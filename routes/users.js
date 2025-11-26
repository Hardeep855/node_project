const express = require('express');
const router = express.Router();

router.get('/home', (req, res)=>{
    res.render('home');
});

router.get('/json-example', (req, res)=>{
    res.json({ message: "This is a JSON response" });
});


module.exports = router;