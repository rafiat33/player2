const router = require('express').Router()
    const { createScore } = require('../config/controller/scoreController');

    router.post('/player/:playerId,createScore')

    module.exports = router