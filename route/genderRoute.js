
const express = require("express")
const router = express.Router()
const genderController = require("../controller/genderController")

router.get("/classify", genderController.genderPrediction)

module.exports = router

//GET/api/classify?name={name}