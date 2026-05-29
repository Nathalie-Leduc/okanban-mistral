import Joi from "joi";
import { checkBody } from "../utils/common.util.js";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export function validateAuth(req, res, next) {
    const authSchema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
    });

    // Fonction pour vérifier si une erreur est parvenu dans les validations
    // Lorsque erreur dans les validations, répond un statut 400 BAD REQUEST avec les erreurs des validations
    checkBody(authSchema, req.body, res, next);
}

export function authenticate(req, res, next) {

    // Récupération du token qui a été envoyé dans le header
    const authHeader = req.headers.authorization;

    // Vérification si le token exist dans la requête, sinon réponse 401 UNAUTHORIZED
    if (!authHeader) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ error: "Authorization token is missing or invalid" });
    }

    // On split authHeader pour récupérer seulement le token car authHeader = "Bearer token"
    // Split éclate dans un tableau une chaine de caractère par rapport au paramètre de la fonction, ici un espace
    const token = authHeader.split(" ")[1];

    try {

        // Décodage et vérification du token pour récupérer le payload
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // On stock le payload du token dans une propriété user
        req.user = decoded;

        // On va executer la suite (fonction de controller)
        next();
    } catch(error) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ error: "Invalid or expired token" });
    }
}

export async function isAdmin(req, res, next) {
    const user = await User.findByPk(req.user.user_id, {
        include: ['role']
    });

    if (!user) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ error: "Access denied" });
    } 


    //J04 Restriction PACTH pour tous les utilisateurs (y compris admin) sur req.body
    // sur position et list_id pour les cartes
    // sur position pour les listes
    // les autres requêtes POST, GET et DELETE ne sont pas affectées
    if (req.method === 'PATCH') {
        const path = req.path; // on récupère le chemin de la requête (ex: "1" pour /cards/1)
        
        // Restriction pour les cartes : uniquement position et list_id, pour la requête cards/:id
        if (path.includes('/cards/') || req.baseUrl.includes('/cards')) {
            const allowedFields = ['position', 'list_id']; //seuls champs autorisés pour la modif
            const filteredBody = {}; //on créé un nouvel objet vide pour contenir uniquement les champs autorisés
            
            // on parcourt chaque champ autorisé
            for (const field of allowedFields) {
                //s'il existe dans req.body envoyé par l'utilisateur
                if (req.body.hasOwnProperty(field)) {
                    //on le copie dans filteredBody
                    filteredBody[field] = req.body[field];
                }
            }
            // et on remplace req.body par la version filtrée
            req.body = filteredBody;
        }
        
        // Restriction pour les listes : uniquement position
        else if (path.includes('/lists/') || req.baseUrl.includes('/lists')) {
            const allowedFields = ['position'];
            const filteredBody = {};
            
            for (const field of allowedFields) {
                if (req.body.hasOwnProperty(field)) {
                    filteredBody[field] = req.body[field];
                }
            }
            
            req.body = filteredBody;
        }
    }
        
    // vérification du rôle admin
    if (user.role.name === "admin") {
        return next();
    } else {
        return res.status(StatusCodes.UNAUTHORIZED).json({ error: "Access denied" });
    }
  

}
