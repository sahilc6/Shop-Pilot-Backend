const express = require('express');
const router = express.Router();
const { 
  getMarketBasket,
  getProductRecommendations,
  getTopPairs,
  getMarketBasketStats,
  getUserPersonalizedRecommendations,
  getUserBasedRecommendations
} = require('../controllers/MarketBasketController');
const requireLogin = require("../middleware/requireLogin");

// ✅ Session-based user routes (NO userId in URL)
router.get('/user/personalized',requireLogin , getUserPersonalizedRecommendations);
router.get('/user/:productName', getUserBasedRecommendations);

// General routes
router.get('/', getMarketBasket);
router.get('/recommendations/:productName', getProductRecommendations);
router.get('/top-pairs', getTopPairs);
router.get('/stats', getMarketBasketStats);

module.exports = router;
