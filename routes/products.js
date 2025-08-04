const {getAllProductsStatc ,getAllProducts } = require('../controllers/products')
const express = require('express')
const router = express.Router()

router.get('/static' , getAllProductsStatc )
router.get('/' , getAllProducts )


module.exports = router ; 