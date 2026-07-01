const express = require('express');

const router = express.Router();
const savedata = require("../controller/data.controller.js");


//const fristge = require("../middelwere/data.middelwere.js");

router.post('/save-age',  savedata.savedata);

module.exports = router;