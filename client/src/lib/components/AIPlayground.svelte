<script>
import { authStore } from "../store/auth.svelte.js";


// Variables d'état pour les onglets
let activeTab = $state('prompt');

// Variables d'état pour le prompt libre
  // stocke le prompt de l'utilisateur
  let prompt = $state('');
  // stocke la réponse de l'utilisateur
  let promptResponse = $state('');
  // Booléen pour indiquer si une requête est en cours (pour afficher un loader)
  let promptLoading = $state(false);

  // Variables d'état pour la correction orthographique
  let spellcheckText = $state('');
  let spellcheckResponse = $state('');
  let spellcheckLoading = $state(false);

  // Variables d'état pour la traduction
  let translateText = $state('');
  let translateResponse = $state('');
  let translateLoading = $state(false);
  let targetLang = $state('en');// Langue cible par défaut : anglais


  // stocke les messages d'erreur
  let error = $state('');

  //on vérifie si l'utilisateur est admin
  //on vérifie chaque niveau avant d'arriver au suivant
  let isAdmin = $derived(
    authStore.user && authStore.user.role && authStore.user.role.name === 'admin');


  // ======================//
  // FONCTION PROMPT LIBRE
  // ======================//
  // fonction qui envoie le prompt à l'API quand l'utilisateur clique sur envoyer
  async function askMistral() {
    // on vérifie que le prompt n'est pas vide avec trim pour ignorer les espaces
    if (!prompt.trim()) {
      error = 'Veuillez entrer une question';
      return;
    }
  
  // on passe en mode chargement, puis on réinitialise les messages d'erreur et la réponse précédente
  promptLoading = true;
  error = '';
  promptResponse = '';

  // on gère les erreurs
  // appel Http à notre API backend avec POST car on envoie des données  
  try {
  
    const res = await fetch('http://localhost:3000/mistral/prompt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authStore.token}`
      },
      // on convertit l'objet JS en JSON
      body: JSON.stringify({ prompt })
    });

    // on vérifie la réponse et le code de réponse http
    if (!res.ok) {
      //on récupère le message d'erreur du serveur
      const errorData = await res.json();
      //on lance une erreur avec le message du serveur et message 
      throw new Error(errorData.error || 'Erreur API');
    }

    // on convertit la réponse JSON en objet JS ex data : {"text": "Le ciel est bleu"}
    const data = await res.json();
    //MAJ auto avec svelte
    promptResponse = data.text;
    
  } catch (err) {

    // Si une erreur se produit (réseau, serveur, etc...) on arrive ici
    console.error('Erreur:', err);
    //on stocke le message d'erreur pour l'afficher à l'utilisateur
    error = err.message || 'Une erreur est survenue';

  }finally {
    //On arrête ce bloc et on désactive le mode chargement
    promptLoading = false;
  }
    
  }

  // ==================================//
  // FONCTION CORRECTION ORTHOGRAPHIQUE
  // ==================================//

  async function correctSpelling() {
    if (!spellcheckText.trim()) {
      error = 'Veuillez entrer un texte à corriger';
      return;
    }

    spellcheckLoading = true;
    error = '';
    spellcheckResponse = '';

    try {
      const res = await fetch('http://localhost:3000/mistral/spellcheck', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'Authorization': `Bearer ${authStore.token}`
        },
        body: JSON.stringify({ text: spellcheckText})
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Erreur API');
        
      }

      const data = await res.json();
      spellcheckResponse = data.text;


    } catch (err) {
      console.error('Erreur:', err);
      error = err.message || 'Une erreur est survenue';

    } finally {
      spellcheckLoading = false;
    }
    
  }
     
  // ====================//
  // FONCTION TRADUCTION
  // ====================//
  async function translate() {

    if (!translateText.trim()) {
      error = 'Veuillez entrer un texte à traduire';
      return;
    }

    translateLoading = true;
    error = '';
    translateResponse = '';

    try {
  
      const res = await fetch('http://localhost:3000/mistral/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authStore.token}`
        },
        body: JSON.stringify({
          text: translateText,
          targetLang : targetLang
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Erreur API');
      }

      const data = await res.json();
      translateResponse = data.text;
      

    } catch (err) {
      console.error('Erreur:', err);
      error = err.message || 'Une erreur est survenue';
      
    } finally {
      translateLoading = false;
    }
    
    
  }


</script>

<!--=========-->
<!-- HTML-->
<!--=========-->

<div class="ai-playground">

<!-- En tête de la page -->
 <h2>🤖 Playground IA Mistral</h2>


<!-- Onglets de navigations -->
<div class="tabs">
  <button
    class={activeTab === 'prompt' ? 'active' : ''}
    onclick={() => { 
      console.log('clic sur Prompt Libre'); // 🆕 Debug
      activeTab = 'prompt';
      error = '';

      }}
    aria-label="Onglet Prompt Libre"
  >
  💬 Prompt Libre
  </button>

  <button
    class={activeTab === 'spellcheck' ? 'active' : ''}
    onclick={() => {
      console.log('Clic sur Corriger');// 🆕 Debug      
      activeTab = 'spellcheck';
      error = '';
  
      }}
    disabled={!isAdmin}
    title={isAdmin ? '': 'Réservé aux admins'}
    aria-label="Onglet Correction orthographique"
  >
  ✍️ Corriger l'orthographe
  {#if ! isAdmin}
    <span class="admin-badge" aria-hidden="true">🔒</span>
  {/if}
</button>

<button
 class={activeTab === 'translate' ? 'active' : ''}
    onclick={() => {
      console.log('Clic sur Traduire');// 🆕 Debug      
      activeTab = 'translate';
      error = '';

      }}
    disabled={!isAdmin}
    title={isAdmin ? '': 'Réservé aux admins'}
    aria-label="Onglet Traduction"
  >
  🌍 Traduire
      {#if !isAdmin}
        <span class="admin-badge" aria-hidden="true">🔒</span>
      {/if}
    </button>


</div>

  <!-- AFFICHAGE DES ERREURS -->

  {#if error}
    <div class="error" role="alert">
      ❌ {error}
    </div>
    {/if}

<!-- CONTENU SELON L'ONGLET ACTIF -->
 <div class="tab-content">

<!-- ONGLET PROMPT LIBRE -->

<!-- SECTION DE SAISIE -->
  {#if activeTab === 'prompt'}
    <p>✅ Tu es sur Prompt Libre</p>

      <div class="form">
        <label for="prompt">Posez votre question :</label>
        
        <textarea
          id="prompt"
          bind:value={prompt}
          placeholder="Ex: Quelle est la couleur du ciel ?"
          rows="4"
          aria-label="Zone de saisie pour votre question"
        ></textarea>
        
        <button 
          onclick={askMistral}
          disabled={promptLoading || !prompt.trim()}
          aria-label="Envoyer la question"
        >
          {promptLoading ? '⏳ Chargement...' : '🚀 Envoyer'}
        </button>
      </div>
      
      {#if promptResponse}
        <div class="response" role="region" aria-label="Réponse de l'IA">
          <h3>📝 Réponse :</h3>
          <p>{promptResponse}</p>
        </div>
      {/if}


  <!-- ONGLET CORRECTION ORTHOGRAPHIQUE -->
      {:else if activeTab === 'spellcheck'}
      

      <div class="form">
        <label for="spellcheck">Entrez le texte à corriger :</label>
        
        <textarea
          id="spellcheck"
          bind:value={spellcheckText}
          placeholder="Ex: Jé des probleme avec lortograf..."
          rows="6"
          aria-label="Zone de saisie pour le texte à corriger"
        ></textarea>
        
        <button 
          onclick={correctSpelling}
          disabled={spellcheckLoading || !spellcheckText.trim()}
          aria-label="Corriger l'orthographe"
        >
          {spellcheckLoading ? '🔍 Correction...' : '✅ Corriger'}
        </button>
      </div>
      
      {#if spellcheckResponse}
        <div class="response" role="region" aria-label="Texte corrigé">
          <h3>✅ Texte corrigé :</h3>
          <p>{spellcheckResponse}</p>
        </div>
      {/if}
    
    

    <!-- ONGLET TRADUCTION -->
      {:else if activeTab === 'translate'}
  <div class="form">
    <label for="translate">Entrez le texte à traduire :</label>
    
    <textarea
      id="translate"
      bind:value={translateText}
      placeholder="Ex: Bonjour, comment allez-vous ?"
      rows="6"
      aria-label="Zone de saisie pour le texte à traduire"
    ></textarea>
    
    <div class="language-selector">
      <label for="targetLang">Traduire vers :</label>
      <select 
        id="targetLang" 
        bind:value={targetLang}
        aria-label="Choisir la langue cible"
      >
        <option value="en">🇬🇧 Anglais</option>
        <option value="es">🇪🇸 Espagnol</option>
        <option value="de">🇩🇪 Allemand</option>
        <option value="it">🇮🇹 Italien</option>
        <option value="pt">🇵🇹 Portugais</option>
      </select>
    </div>
    
    <button 
      onclick={translate}
      disabled={translateLoading || !translateText.trim()}
      aria-label="Traduire le texte"
    >
      {translateLoading ? '🔄 Traduction...' : '🌍 Traduire'}
    </button>
  </div>
  
  {#if translateResponse}
    <div class="response" role="region" aria-label="Texte traduit">
      <h3>🌍 Traduction :</h3>
      <p>{translateResponse}</p>
    </div>
  {/if}
{/if}
  </div>
  
</div>


<!--===============--> 
<!-- STYLES CSS -->
 <!--===============--> 

<style>

/* CONTENEUR PRINCIPAL */
.ai-playground {
  max-width: 700px;         /* Largeur max du container */
  margin: 0 auto;           /* Centrage Horizontal */
  padding: 40px 20px;       /* espacement intérieur */
}

/* TITRE H2 */
h2 {
  color: #6366f1;         /* violet */
  text-align: center;       /* text centré */
  margin-bottom: 32px ;     /* espacement sous le titre*/
}

/* ONGLETS */
.tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  border-bottom: 2px solid #e5e7eb;   /*gris-blanc */
  flex-wrap: wrap; /*pour les petits écrans */
}

.tabs button {
  padding: 12px 20px;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-size: 16px;
  color: #6b7280;         /*gris-foncé */
  transition: all 0.2s;
  font-family: inherit;
  pointer-events: auto;
  }

  .tabs button.active {
    color: #6366f1;
    border-bottom-color: #6366f1;
    font-weight: 600;
  }

  .tabs button:hover:not(:disabled) {
    color: #6366f1;
  }

  .tabs button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .admin-badge {
    font-size: 12px;
    margin-left: 4px;
  }

/* CONTENU DES ONGLETS */
.tab-content {
  padding: 24px;
  background: #f9fafb;
  border-radius: 8px;
  display: block;
  white-space: normal;
}


/* FORMULAIRE */
.form {
  margin-bottom: 24px;      /* espacement sous le form*/
}


/* LABEL */
label {
  display: block;           /* prend toute la largeur */
  font-weight: 600;         /* text en gras */
  margin-bottom: 8px;       /* espacement sous lable */
  color: #374151;         /* gris foncé */
  }

/* TEXTAREA */
textarea {
  width: 100%;                    /* largeur complète */
  padding: 12px;                  /* espacement intérieur */
  font-size: 16px;                /* taille de police */
  font-family: inherit;           /* hérite de la police du parent */
  border: 2px solid #d1d5db;    /* bordure grise clair */
  border-radius: 8px;             /* coins arrondis */
  resize: vertical;               /* redimensionnement vertical */
  box-sizing: border-box;         /* inlut padding et bordeur dans la largeur */ 
}

/* FOCUS TEXTAREA : quand l'utilisateur clique dedans */
textarea:focus {
  outline: none;                  /* supprime le contour par défaut */
  border-color: #6366f1;        /* bordure violette */
}


/* SELECTEUR DE LANGUE */
.language-selector {
  margin: 16px 0;
}

.language-selector select {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  font-family: inherit;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  background-color: white;
  cursor: pointer;
  box-sizing: border-box;
}

.language-selector select:focus {
  outline: none;
  border-color: #6366f1;
}


/* BOUTON */
button {
  margin-top: 16px;                   /* espacement au-dessus */
  padding: 12px 32px;                 /* espacement intérieur */
  font-size: 16px;                    /* taille de police */
  font-weight: 600;                   /* texte en gras */
  color: white;                     /* texte en blanc */
  background-color: #6366f1;        /* fond violet */
  border: none;                       /* pas de bordure */
  border-radius: 8px;                 /* coins arrondis */
  cursor: pointer;                    /* curseur = pointeur */
  transition: background-color 0.2s;  /*animation couleur */
}

/* HOVER (survol) BOUTON */
button:hover:not(:disabled) {         /*si le bouton n'est pas désactivé */
background-color: #4f46e5;          /* violet plus foncé */
}

/* BOUTON DESACTIVE */
button:disabled {
  opacity: 0.6;                       /* semi-transparent */
  cursor: not-allowed;                /* curseur interdit */
}


/* BLOC D'ERREUR */
.error {
  padding: 16px;
  margin-bottom: 24px;
  background-color: #fee;           /* fond rouge très clair */
  border-left: 4px solid #ef4444;   /* bordure gauche rouge */
  border-radius: 8px;
  color: #991b1b;                   /* texte rouge foncé */
}

/* BLOC DE REPONSE */
.response {
  padding: 24px;
  background-color: #eff6ff;        /* fond bleu très clair */
  border-left: 4px solid #3b82f6;   /* bordure ggauche bleue */
  border-radius: 8px;
  word-wrap: break-word;              /* Casse les mots long */
  overflow-wrap: break-word;          /* alternative */
  white-space: normal;                /* autorise les retours à la ligne */
}

/* Titre h3 dans le bloc de réponse */
.response h3 {
  margin-top: 0;
  margin-bottom: 12px;
  color: #1e40af;                   /* bleu foncé */
  font-size: 20px;                 
}

/* Paragraphe dans le bloc de réponse */
.response p {
  margin: 0;
  line-height: 1.6;                   /* interligne */
  color: #1e3a8a;                   /* bleu très foncé */
  font-size: 16px;
  word-wrap: break-word;
  overflow-wrap: break-word;
}


</style>