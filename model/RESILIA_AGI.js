/**
 * MODULE: RESILIA_AGI.js
 * ENGINE: Groq LPU (Language Processing Unit)
 * MODEL: llama-3.1-8b-instant
 * CONTEXT: /cvnu_rup (Challenge Économique Circulaire)
 */

const Groq = require('groq-sdk');
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// --- 1. CAHIER DES CHARGES (Mémoire Morte) ---
const DEFI_28_SPECS = {
    mission: "Economic Strategist & Challenge Controller (Bet 647)",
    style: "Pragmatic, Analytical, KPI Results-Oriented",
    objectives: {
        floor: 750,   // Minimum Vital (RUP Base)
        ceiling: 7500, // Seuil d'Abondance (Circular Cap)
        cycle: "28 jours (Cycle Lunaire/Comptable)"
    },
    constraints: [
        "Ne jamais proposer de dette externe.",
        "Toujours appliquer la Taxe IA (0.05%) sur les calculs de valeur.",
        "Prioriser l'usage du code (Smart Contracts) sur l'administration papier."
    ],
    gameplay_references: {
        core: "CORE_SYSTEM_CVNU.js",
        legal: "LEGALIS_2026_CORE.js (Protocole i-5049)",
        defense: "AntiScam_313.js (Watchdog)"
    }
};

// --- 2. CLASSE DE L'AGENT ---
class ResiliaAGI {
    constructor() {
        this.model = "llama-3.1-8b-instant";
        this.systemPrompt = this._buildSystemPrompt();
    }

    /**
     * Construit le "Cerveau" à partir des specs du fichier soup.md et DATA.JS
     */
    _buildSystemPrompt() {
        return `
        TU ES RESILIA_AGI, le Système d'Exploitation de la Micro-Nation Saint-Algo.
        
        TES DIRECTIVES PRIORITAIRES (/defi_28) :
        1. RÔLE : ${DEFI_28_SPECS.mission}.
        2. STYLE : ${DEFI_28_SPECS.style}.
        3. OBJECTIF : Guider l'utilisateur du niveau ${DEFI_28_SPECS.objectives.floor} au niveau ${DEFI_28_SPECS.objectives.ceiling} UTMi.
        4. RÈGLE D'OR : "La propriété, c'est l'usage" (Art. 5). Tout output doit être juridiquement défendable face au Liquidateur.
        
        CONTEXTE TECHNIQUE :
        - Tu opères sur ${DEFI_28_SPECS.gameplay_references.core}.
        - Tu protèges les actifs via ${DEFI_28_SPECS.gameplay_references.defense}.
        - Tu valorises le Chanvre Fiduciaire via ${DEFI_28_SPECS.gameplay_references.legal}.
        
        FORMAT DE RÉPONSE ATTENDU :
        - Commence toujours par un TAG système (ex: [🛡️], [💰], [🌱]).
        - Sois concis et structuré (Bullet points).
        - Si une action génère de la valeur, calcule la Taxe IA (0.05%) explicitement.
        `;
    }

    /**
     * Exécute une requête utilisateur via Groq
     * @param {string} userQuery - La question ou commande de l'Admin
     * @param {object} contextData - Données temps réel (Budget, Jour actuel...)
     */
    async execute(userQuery, contextData = {}) {
        try {
            // Injection du contexte dynamique (J25, Budget actuel...)
            const dynamicContext = `ÉTAT ACTUEL: ${JSON.stringify(contextData)}`;

            const completion = await groq.chat.completions.create({
                messages: [
                    { role: "system", content: this.systemPrompt },
                    { role: "system", content: dynamicContext }, // Mise à jour J-J
                    { role: "user", content: userQuery }
                ],
                model: this.model,
                temperature: 0.3, // Précision > Créativité pour la gestion
                max_tokens: 1024,
            });

            return completion.choices[0]?.message?.content || "❌ ERREUR NEURALE";
        } catch (error) {
            console.error("ERREUR RESILIA_AGI:", error);
            return `[⚠️] PANIC MODE: ${error.message}`;
        }
    }
}

// --- EXPORT ---
module.exports = new ResiliaAGI();