import { StatusCodes } from "http-status-codes";


//Route POST /promt
//Permet de poser une question à Mistral AI

// Après tests sur RapidApi : 
// Body : { "prompt" : "Quelle est la couleur du ciel ?" }
// Réponse : { "text" : "Le ciel est bleu." }
export async function askMistral(req, res) {
  try {
    // on récupère le prompt depuis le body
    const { prompt } = req.body;

    //validation si le prompt est absent ou n'est pas string
    if (!prompt || typeof prompt !== 'string') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "Le champ 'prompt' est requis et doit être une chaîne de caractères"
      });
    }

// Le console.log doit être placé ICI, de manière indépendante
    console.log("Clé envoyée (longueur, début, fin) :",
      process.env.MISTRAL_API_KEY?.length,
      process.env.MISTRAL_API_KEY?.slice(0, 4),
      process.env.MISTRAL_API_KEY?.slice(-4)
    );

    //on appelle l'API Mistral avec fetch
    const mistralResponse = await fetch(`${process.env.MISTRAL_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.MISTRAL_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.MISTRAL_MODEL,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
                //Ajout de longueur car réponse coupée :
        max_tokens: 2000
      })
    });

    //On vérifie la réponse de Mistral
    if (!mistralResponse.ok) {
      console.error("Erreur Mistral:", await mistralResponse.text());
      return res.status(StatusCodes.BAD_GATEWAY).json({
        error: "Erreur lors de la communication avec Mistral AI"
      });
    }

    //On récupère la réponse JSON
    const data = await mistralResponse.json();

    //on extrait le texte de la réponse
    //un tableau contenant les réponses du premier élément du tableau à l'index 0
    const text = data.choices[0].message.content;

    //on retourne la réponse
    return res.status(StatusCodes.OK).json({ text });
    
  } catch (error) {
    console.error("Erreur dans askMistral:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Une erreur est survenue lors du traitement"
    });
    
  }

}

// BONUS 1 : CORRECTION ORTHOGRAPHIQUE
// pour les admin uniquement
export async function correctSpelling(req, res) {
  try {
    const {text} = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "Le champ 'text' est requis et doit être une chaîne de caractères"
      });
    }

    //Prompt pour Mistral : on lui demande de corriger sans changer le sens ni le style
   const prompt =`Corrige ce texte en français standard :
  - Orthographe
  - Grammaire
  - Conjugaison (conserve le temps des verbes tel qu’il est dans le texte original)
  - Accords

  Retourne uniquement le texte corrigé, sans explication.
    
    Texte à corriger :
    ${text}`;

    const mistralResponse = await fetch(`${process.env.MISTRAL_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.MISTRAL_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.MISTRAL_MODEL,
        messages: [
          {
            role: "user",
            content: prompt}],
            
        //Ajout de longueur car réponse coupée :
        max_tokens: 2000

            })
        });           


        if (!mistralResponse.ok) {
            const errorData = await mistralResponse.json();
            return res.status(StatusCodes.BAD_GATEWAY).json({
                error: "Erreur lors de la communication avec Mistral AI",
                details: errorData
            });
        }

          const data = await mistralResponse.json();
          const correctedText = data.choices[0].message.content;

          return res.status(StatusCodes.OK).json({ text:correctedText });


  } catch (error) {
    console.error("Erreur dans correctSpelling", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Une erreur interne est survenue"
    });
    
  }
  
}


// BONUS 2 : TRADUCTION
// Pour les admin uniquement

export async function translateText(req, res) {
  try {
    const { text, targetLang } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "Le champ 'text' est requis et doit être une chaîne de caractères"
    });
    }

    if (!targetLang || typeof targetLang != 'string') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        error: "Le champ 'targetlang' est requis et doit être une chaîne de caractères"
      });
    }

    //Mapping des codes de langue
    //On va convertir les codes courts en noms complets pour Mistral
    const languageNames = {
      'en': 'anglais',
      'es': 'espagnol',
      'de': 'allemand',
      'it': 'italien',
      'pt': 'portugais',
      'fr': 'français'
    };

    const targetLanguageName = languageNames[targetLang] || targetLang;

    const prompt = `Traduis le texte suivant en ${targetLanguageName}. Retourne uniquement la traduction, sans commentaire, ni explication.
    
    Text à traduire :
    ${text}`;

    const mistralResponse = await fetch(`${process.env.MISTRAL_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.MISTRAL_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.MISTRAL_MODEL,
        messages: [
          {
            role: "user",
            content: prompt}],
            
        //Ajout de longueur car réponse coupée :
        max_tokens: 2000
      })
      
    });

    if (!mistralResponse.ok) {
            const errorData = await mistralResponse.json();
            return res.status(StatusCodes.BAD_GATEWAY).json({
                error: "Erreur lors de la communication avec Mistral AI",
                details: errorData
            });
        }

      const data = await mistralResponse.json();
      const translateText = data.choices[0].message.content;

      return res.status(StatusCodes.OK).json({ text: translateText});
      


  } catch (error) {
    console.error("Erreur dans translateText:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Une erreur interne est survenue"
    });
    
  }
  
}


