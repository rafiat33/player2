const express = require('express');
const router = express.Router();

const { createplayer, findall, findOne, update, deleteOneplayer } =require('../config/controller/userController');


router.post('/player', createplayer)

router.get('/players',findall)
router.get('/player/:id',findOne)
router.put('/player/:id',update)
router.delete('/player/:id',deleteOneplayer)

module.exports = router;