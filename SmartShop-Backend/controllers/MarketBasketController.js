// ============================================
// controllers/MarketBasketController.js
// ============================================

const { 
  computeAssociations, 
  getRecommendationsForProduct,
  getTopProductPairs,
  getPersonalizedRecommendations
} = require("../service/MarketBasketService");

/**
 * Get all market basket association rules
 * GET /api/marketBasket?minSupport=0.05&minConfidence=0.3&limit=50
 */
async function getMarketBasket(req, res) {
  try {
    const minSupport = parseFloat(req.query.minSupport) || 0.05;
    const minConfidence = parseFloat(req.query.minConfidence) || 0.3;
    const limit = parseInt(req.query.limit) || 50;

    // ✅ FIX: userId from session
    const userId = req.user?.id || null;

    if (minSupport < 0 || minSupport > 1) {
      return res.status(400).json({
        success: false,
        message: "minSupport must be between 0 and 1"
      });
    }

    if (minConfidence < 0 || minConfidence > 1) {
      return res.status(400).json({ 
        success: false,
        message: "minConfidence must be between 0 and 1" 
      });
    }

    const rules = await computeAssociations(minSupport, minConfidence, userId);
    const limitedRules = rules.slice(0, limit);

    res.status(200).json({
      success: true,
      count: limitedRules.length,
      totalRules: rules.length,
      parameters: { minSupport, minConfidence, limit },
      rules: limitedRules
    });
  } catch (err) {
    console.error("Error in getMarketBasket:", err);
    res.status(500).json({ 
      success: false,
      message: "Failed to compute market basket analysis",
      error: err.message 
    });
  }
}

/**
 * Get product recommendations
 * GET /api/marketBasket/recommendations/:productName?limit=5
 */
async function getProductRecommendations(req, res) {
  try {
    const { productName } = req.params;
    const limit = parseInt(req.query.limit) || 5;

    // ✅ FIX
    const userId = req.user?.id || null;

    if (!productName) {
      return res.status(400).json({ 
        success: false,
        message: "Product name is required" 
      });
    }

    if (limit < 1 || limit > 20) {
      return res.status(400).json({ 
        success: false,
        message: "Limit must be between 1 and 20" 
      });
    }

    const recommendations = await getRecommendationsForProduct(
      decodeURIComponent(productName),
      limit,
      userId
    );

    res.status(200).json({
      success: true,
      product: productName,
      count: recommendations.length,
      recommendations
    });
  } catch (err) {
    console.error("Error in getProductRecommendations:", err);
    res.status(500).json({ 
      success: false,
      message: "Failed to get product recommendations",
      error: err.message 
    });
  }
}

/**
 * Get top product pairs
 * GET /api/marketBasket/top-pairs?limit=10
 */
async function getTopPairs(req, res) {
  try {
    const limit = parseInt(req.query.limit) || 10;

    // ✅ FIX
    const userId = req.user?.id || null;

    if (limit < 1 || limit > 50) {
      return res.status(400).json({ 
        success: false,
        message: "Limit must be between 1 and 50" 
      });
    }

    const topPairs = await getTopProductPairs(limit, userId);

    res.status(200).json({
      success: true,
      count: topPairs.length,
      pairs: topPairs
    });
  } catch (err) {
    console.error("Error in getTopPairs:", err);
    res.status(500).json({ 
      success: false,
      message: "Failed to get top product pairs",
      error: err.message 
    });
  }
}

/**
 * Get personalized recommendations for logged-in user
 * GET /api/marketBasket/user/personalized?limit=10
 */
async function getUserPersonalizedRecommendations(req, res) {
  try {
    const userId = req.user?.id;
    const limit = parseInt(req.query.limit) || 10;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }

    const { recommendations = [] } = await getPersonalizedRecommendations(userId, limit);

    res.status(200).json({
      success: true,
      count: recommendations.length,
      recommendations
    });
  } catch (err) {
    console.error("Error in getUserPersonalizedRecommendations:", err);
    res.status(500).json({
      success: false,
      message: "Failed to get personalized recommendations",
      error: err.message
    });
  }
}


/**
 * Get user-based recommendations for a product
 * GET /api/marketBasket/user/product/:productName?limit=5
 */
async function getUserBasedRecommendations(req, res) {
  try {
    const { productName } = req.params;
    const limit = parseInt(req.query.limit) || 5;

    // ✅ FIX
    const userId = req.user?.id;

    if (!productName) {
      return res.status(400).json({
        success: false,
        message: "Product name is required"
      });
    }

    const recommendations = await getRecommendationsForProduct(
      decodeURIComponent(productName),
      limit,
      userId
    );

    res.status(200).json({
      success: true,
      product: productName,
      count: recommendations.length,
      recommendations
    });
  } catch (err) {
    console.error("Error in getUserBasedRecommendations:", err);
    res.status(500).json({
      success: false,
      message: "Failed to get user-based recommendations",
      error: err.message
    });
  }
}

/**
 * Get market basket statistics
 * GET /api/marketBasket/stats
 */
async function getMarketBasketStats(req, res) {
  try {
    // ✅ FIX
    const userId = req.user?.id || null;

    const rules = await computeAssociations(0.01, 0.1, userId);

    if (rules.length === 0) {
      return res.status(200).json({
        success: true,
        stats: null
      });
    }

    const avgSupport = rules.reduce((sum, r) => sum + r.support, 0) / rules.length;
    const avgConfidence = rules.reduce((sum, r) => sum + r.confidence, 0) / rules.length;
    const avgLift = rules.reduce((sum, r) => sum + r.lift, 0) / rules.length;

    const maxSupport = Math.max(...rules.map(r => r.support));
    const maxConfidence = Math.max(...rules.map(r => r.confidence));
    const maxLift = Math.max(...rules.map(r => r.lift));

    res.status(200).json({
      success: true,
      stats: {
        totalRules: rules.length,
        averages: {
          support: Number(avgSupport.toFixed(4)),
          confidence: Number(avgConfidence.toFixed(4)),
          lift: Number(avgLift.toFixed(4))
        },
        maximums: {
          support: Number(maxSupport.toFixed(4)),
          confidence: Number(maxConfidence.toFixed(4)),
          lift: Number(maxLift.toFixed(4))
        }
      }
    });
  } catch (err) {
    console.error("Error in getMarketBasketStats:", err);
    res.status(500).json({ 
      success: false,
      message: "Failed to get market basket statistics",
      error: err.message 
    });
  }
}

module.exports = { 
  getMarketBasket,
  getProductRecommendations,
  getTopPairs,
  getMarketBasketStats,
  getUserPersonalizedRecommendations,
  getUserBasedRecommendations
};
