/**
 * Optimiseur Fiscal - Économie Circulaire
 * @context Intérêt détecté: TVA/Périmètre
 * @complexity Moyenne
 * @reward +500 crédits
 */

class FiscalOptimizer {
  constructor() {
    this.tvaRates = {
      RETAIL: 5.5,    // Grande distribution
      ENERGY: 10,     // Énergie & Transport
      DIGITAL: 20,    // E-commerce
      STANDARD: 20    // Taux par défaut
    };
    this.optimizations = [];
  }

  /**
   * Optimise les flux TVA selon le secteur
   */
  optimizeTVA(transactions) {
    return transactions.map(tx => {
      const rate = this.tvaRates[tx.sector] || this.tvaRates.STANDARD;
      const tva = tx.amount * (rate / 100);
      const deductible = tx.category === 'RETAIL';
      
      // Redistribution CVNU (30% de la TVA)
      const redistribution = tva * 0.3;
      
      this.optimizations.push({
        transaction: tx.id,
        original_amount: tx.amount,
        tva_applied: tva,
        rate_used: rate,
        deductible,
        redistribution,
        timestamp: Date.now()
      });
      
      return {
        ...tx,
        tva,
        rate,
        deductible,
        redistribution,
        net: tx.amount - tva + (deductible ? tva * 0.2 : 0)
      };
    });
  }

  /**
   * Calcule le potentiel d'optimisation
   */
  calculateOptimizationPotential(yearlyRevenue) {
    const sectors = Object.keys(this.tvaRates);
    const potential = {};
    
    sectors.forEach(sector => {
      if (sector !== 'STANDARD') {
        const rate = this.tvaRates[sector];
        const standardTVA = yearlyRevenue * 0.2;
        const optimizedTVA = yearlyRevenue * (rate / 100);
        const saving = standardTVA - optimizedTVA;
        
        potential[sector] = {
          rate: rate + '%',
          saving: Math.round(saving),
          redistribution: Math.round(optimizedTVA * 0.3)
        };
      }
    });
    
    return potential;
  }

  /**
   * Génère un rapport d'optimisation
   */
  generateReport() {
    const totalSaved = this.optimizations.reduce(
      (sum, opt) => sum + (opt.deductible ? opt.tva_applied * 0.2 : 0), 
      0
    );
    
    return {
      total_optimizations: this.optimizations.length,
      total_saved: Math.round(totalSaved),
      total_redistributed: Math.round(
        this.optimizations.reduce((sum, opt) => sum + opt.redistribution, 0)
      ),
      efficiency: ((totalSaved / this.optimizations.length) * 100).toFixed(2) + '%'
    };
  }
}

// Export
if (typeof module !== 'undefined') {
  module.exports = FiscalOptimizer;
}

console.log('💰 Optimiseur Fiscal initialisé');