const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');

router.get('/profile', authenticateToken, (req, res)=>{
    res.json({
        message: "welcome to you profile",
        user: req.user //jwt payload i.e user_id and email
    });
});

module.exports = router;
