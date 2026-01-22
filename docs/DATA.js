/**
 * DATA_CORE_B_QPV - Iteration 1: Circular Economy & AI Taxation
 * Context: Smart Contracts & DataLoader CORE_SYSTEM_CVNU.js
 */

const DATA_SYSTEM = {
    // Paramètres de la Taxation IA (Base 1 unit multi-currency)
    TAX_CONFIG: {
        IA_FEE_RATE: 0.05,          // 5% de taxe sur chaque appel de fonction IA
        CIRCULAR_REBATE: 0.02,      // Remise de 2% si le produit est issu de l'économie circulaire
        VAT_THRESHOLD: 750,         // Seuil d'activation du MVP (Objectif 750 -> 7500)
        CURRENCY_UNIT: "QI-UNIT",   // Unité de compte locale
    },

    // Définition des Rôles et des Poids de Contribution (Calcul du Level)
    SYSTEM_ROLES: [
        { id: "ARCHITECT", weight: 1.5, tasks: ["design", "optimization"] },
        { id: "CONTROLLER", weight: 1.2, tasks: ["validation", "kpi"] },
        { id: "STRATEGIST", weight: 1.3, tasks: ["market", "circular"] }
    ],

    // Mapping des flux de l'économie circulaire (Source de revenus passifs)
    CIRCULAR_FLOWS: {
        LOCAL_AI_TRAINING: { tax_impact: -0.01, priority: "HIGH" },
        RESOURCE_RECYCLING: { tax_impact: -0.015, priority: "MEDIUM" },
        PEER_TO_PEER_VAL: { tax_impact: -0.005, priority: "HIGH" }
    },

    // État initial des revenus (Suivi Défi_28)
    CHALLENGE_STATUS: {
        current_day: 1,
        total_revenue: 0,
        passive_income_stream: 0,
        active_bots: 0
    }
};

export default DATA_SYSTEM;