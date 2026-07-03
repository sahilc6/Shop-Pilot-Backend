// ============================================
// service/MarketBasketService.js - Updated with User-Based Analysis
// ============================================
const Bill = require("../models/Bill");

/**
 * Compute Market Basket Analysis (Association Rules)
 * @param {number} minSupport - Minimum support threshold (0-1)
 * @param {number} minConfidence - Minimum confidence threshold (0-1)
 * @param {string|null} userId - Optional: Filter by specific user
 * @returns {Array} Association rules
 */
async function computeAssociations(minSupport = 0.05, minConfidence = 0.3, userId = null) {
  try {
    // Build query - filter by user if provided
    const query = { status: "PAID" };
    if (userId) {
      query.userId = userId;
    }


    // Fetch bills (all or user-specific)
    const bills = await Bill.find(query);
    
    if (!bills || bills.length === 0) {
      console.warn(userId
        ? `No bills found for user ${userId}`
        : "No bills found for Market Basket Analysis"
      );
      return [];
    }

    const totalTransactions = bills.length;
    const pairCount = {};
    const itemCount = {};

    // Count individual items and pairs
    bills.forEach(bill => {
      const itemNames = bill.items.map(i => i.name);
      const uniqueItems = [...new Set(itemNames)];

      // Count individual items
      uniqueItems.forEach(name => {
        itemCount[name] = (itemCount[name] || 0) + 1;
      });

      // Count pairs
      for (let i = 0; i < uniqueItems.length; i++) {
        for (let j = i + 1; j < uniqueItems.length; j++) {
          const pair = [uniqueItems[i], uniqueItems[j]].sort().join(" & ");
          pairCount[pair] = (pairCount[pair] || 0) + 1;
        }
      }
    });

    const rules = [];

    // Generate association rules
    for (const pair in pairCount) {
      const [itemA, itemB] = pair.split(" & ");
      
      const pairFrequency = pairCount[pair];
      const itemAFrequency = itemCount[itemA];
      const itemBFrequency = itemCount[itemB];

      const support = pairFrequency / totalTransactions;
      if (support < minSupport) continue;

      const confidenceAtoB = pairFrequency / itemAFrequency;
      const confidenceBtoA = pairFrequency / itemBFrequency;

      const liftAtoB = confidenceAtoB / (itemBFrequency / totalTransactions);
      const liftBtoA = confidenceBtoA / (itemAFrequency / totalTransactions);

      // Add rule A→B
      if (confidenceAtoB >= minConfidence) {
        rules.push({
          antecedent: itemA,
          consequent: itemB,
          pair: pair,
          support: Number(support.toFixed(4)),
          confidence: Number(confidenceAtoB.toFixed(4)),
          lift: Number(liftAtoB.toFixed(4)),
          transactions: pairFrequency,
          recommendation: `If customer buys "${itemA}", recommend "${itemB}"`,
        });
      }

      // Add rule B→A
      if (confidenceBtoA >= minConfidence) {
        rules.push({
          antecedent: itemB,
          consequent: itemA,
          pair: pair,
          support: Number(support.toFixed(4)),
          confidence: Number(confidenceBtoA.toFixed(4)),
          lift: Number(liftBtoA.toFixed(4)),
          transactions: pairFrequency,
          recommendation: `If customer buys "${itemB}", recommend "${itemA}"`,
        });
      }
    }

    // Sort by lift, then confidence
    rules.sort((a, b) => {
      if (Math.abs(b.lift - a.lift) > 0.1) {
        return b.lift - a.lift;
      }
      return b.confidence - a.confidence;
    });

    console.log(
      userId 
        ? `✅ Generated ${rules.length} rules for user ${userId} from ${totalTransactions} transactions`
        : `✅ Generated ${rules.length} rules from ${totalTransactions} transactions`
    );

    return rules;
  } catch (error) {
    console.error("Error computing Market Basket Analysis:", error);
    throw error;
  }
}

/**
 * Get recommendations for a specific product
 * @param {string} productName - Product to get recommendations for
 * @param {number} limit - Maximum recommendations
 * @param {string|null} userId - Optional: Filter by user
 * @returns {Array} Recommended products
 */
async function getRecommendationsForProduct(productName, limit = 5, userId = null) {
  try {
    // Use lower thresholds for user-specific (less data)
    const minSupport = userId ? 0.01 : 0.03;
    const minConfidence = userId ? 0.15 : 0.2;
    
    const rules = await computeAssociations(minSupport, minConfidence, userId);
    
    const recommendations = rules
      .filter(rule => rule.antecedent === productName)
      .slice(0, limit)
      .map(rule => ({
        product: rule.consequent,
        confidence: `${(rule.confidence * 100).toFixed(1)}%`,
        lift: rule.lift,
        strength: rule.lift > 1.5 ? 'Strong' : rule.lift > 1.2 ? 'Moderate' : 'Weak'
      }));

    return recommendations;
  } catch (error) {
    console.error("Error getting recommendations:", error);
    throw error;
  }
}

/**
 * Get top product pairs
 * @param {number} limit - Number of pairs to return
 * @param {string|null} userId - Optional: Filter by user
 * @returns {Array} Top product pairs
 */
async function getTopProductPairs(limit = 10, userId = null) {
  try {
    const minSupport = userId ? 0.02 : 0.05;
    const minConfidence = userId ? 0.2 : 0.3;
    
    const rules = await computeAssociations(minSupport, minConfidence, userId);
    
    const uniquePairs = [];
    const seenPairs = new Set();
    
    for (const rule of rules) {
      if (!seenPairs.has(rule.pair)) {
        seenPairs.add(rule.pair);
        uniquePairs.push({
          pair: rule.pair,
          support: rule.support,
          confidence: rule.confidence,
          lift: rule.lift,
          transactions: rule.transactions,
          displayText: `${rule.pair} (${(rule.confidence * 100).toFixed(0)}%)`
        });
      }
      if (uniquePairs.length >= limit) break;
    }

    return uniquePairs;
  } catch (error) {
    console.error("Error getting top product pairs:", error);
    throw error;
  }
}

/**
 * Get personalized recommendations based on user's purchase history
 * @param {string} userId - User ID
 * @param {number} limit - Number of recommendations
 * @returns {Array} Personalized product recommendations
 */
async function getPersonalizedRecommendations(userId, limit = 10) {
  try {
    const userBills = await Bill.find({
      userId,
      status: "PAID"
    });

    if (!userBills || userBills.length === 0) {
      return {
        recommendations: [],
        message: "No purchase history available for this user"
      };
    }

    // Count product frequency
    const productCount = {};

    userBills.forEach(bill => {
      bill.items.forEach(item => {
        productCount[item.name] = (productCount[item.name] || 0) + 1;
      });
    });

    // Convert to array and sort by frequency
    const recommendations = Object.entries(productCount)
      .sort((a, b) => b[1] - a[1]) // descending order
      .slice(0, limit)
      .map(([product, count], index) => ({
        rank: index + 1,
        product,
        purchaseCount: count
      }));

    console.log(`✅ Top ${recommendations.length} products for user ${userId}`);

    return {
      success: true,
      count: recommendations.length,
      recommendations
    };

  } catch (error) {
    console.error("Error getting personalized recommendations:", error);
    throw error;
  }
}


module.exports = { 
  computeAssociations, 
  getRecommendationsForProduct,
  getTopProductPairs,
  getPersonalizedRecommendations
};