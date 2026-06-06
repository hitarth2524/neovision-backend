const express = require('express');
const router = express.Router();

// GET /api/stats
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      yearsExperience: 15,
      partnerPharmacies: 500,
      distributionCenters: 85,
      countriesServed: 42,
      productsDistributed: 1200,
      fulfillmentAccuracy: 99.9,
      warehouseCapacity: 500000,
      vehicleFleet: 250
    }
  });
});

module.exports = router;
