import argon2 from "argon2";
import { Role, User } from "../models/index.js";
import { sanitize } from "express-xss-sanitizer";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";

export async function registerUser(req, res) {

    // Destructuration de body pour récupérer username et password
    const { username, password } = sanitize(req.body);

    try {
        // Hachage du mot de passe
        const passwordHashed = await argon2.hash(password);

        // On va chercher le role user
        const userRole = await Role.findOne({
            where: {
                name: "user"
            }
        });

        // Création de l'utilisateur
        // Si l'utilisateur existe déjà, on passe dans le catch car erreur sur la contrainte d'unicité
        const user = await User.create({
            username,
            password: passwordHashed,
            // On défini le role de l'utilisateur via userRole
            role_id: userRole.id
        });

        // réponse avec les données de l'utilisateur sans son mot de passe
        return res.status(StatusCodes.CREATED).json({
            id: user.id,
            username: user.username
        })
    } catch(error) {

        // Vérification de l'erreur de la contrainte d'unicité pour répondre un statut 409 CONFLICT
        if (error.name == "SequelizeUniqueConstraintError") {
            return res.status(StatusCodes.CONFLICT).json({
                error: "Username already exist"
            });
        }

        // Erreur 500 INTERNAL SERVER ERROR en cas d'autre erreur.
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            error: "Internel Server Error"
        });
    }
}

export async function login(req, res) {
    const { username, password } = req.body;

    try {

        // Récupération de l'utilisateur dans la BDD
        const user = await User.findOne({
            where: {
                username
            }
        });

        // Vérifier si l'utilisateur n'existe et si le mot de passe n'est pas correcte
        if (!user || !(await argon2.verify(user.password, password))) {
            return res.status(StatusCodes.UNAUTHORIZED).json({
                error: "Invalid credentials"
            });
        }

        // Création d'un token avec la fonction sign de jwt
        // Paypload : { user_id: 1 }
        const token = jwt.sign(
            {
                user_id: user.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.status(StatusCodes.OK).json({ token });
        
        // Stockage du token, soit avec localStorage en front (moins sécurisé car faille XSS)
        // Ou via un cookie httpOnly en réponse du back
        return res.cookie('token', token, {httpOnly: true});
    } catch(error) {
        // Erreur 500 INTERNAL SERVER ERROR en cas d'autre erreur.
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            error: "Internel Server Error"
        });
    }
}

export async function me(req, res) {
    try {
        // findByPk = recherche par la clé primaire de la table du model User
        // attributes = sélectionne les colonnes id et username
        const user = await User.findByPk(req.user.user_id, {
            attributes: ['id', 'username'],
            include: {
                model: Role,
                as: 'role',
                attributes: ['name']
            }
        });

        if (!user) return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found" });
        
        return res.json(user);
    } catch(error) {
        // Techniquement possible d'utiliser next(error) pour renvoyer dans le errorHandler dans app.js
        // Ne pas oublié d'ajouter le paramètre next dans la fonction

        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal Server Error" });
    }
}