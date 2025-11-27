const express = require('express');
const router = express.Router();
const path = require('path');
const { readData } = path.join(__dirname, '..', 'utils', 'files');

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
});



module.exports = router;