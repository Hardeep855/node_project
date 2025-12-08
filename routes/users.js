const express = require('express');
const router = express.Router();
<<<<<<< HEAD
const path = require('path');
const { readData } = require('../utils/files.js');


router.get('/home', (req, res)=>{
    res.render('home');
});

router.get('/json-example', (req, res)=>{
    res.json({ message: "This is a JSON response" });
});

router.get('/api/v1/users', async (req, res) =>{
    try {
        const data = await readData();
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send(`Internal Server Error: ${error}`);
        console.log(error);
    }
=======

router.get('/home' , (req, res)=>{
   res.render('home');
>>>>>>> bca806da5e82c013ad21c0333d4fcbcc1d7186b9
});



<<<<<<< HEAD
module.exports = router;
=======
module.exports = router ;
>>>>>>> bca806da5e82c013ad21c0333d4fcbcc1d7186b9
