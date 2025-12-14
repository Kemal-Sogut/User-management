const express  = require('express')
const router = express.Router();
const customerController = require('../controllers/customerController')

/** 
 * Customer Routes
 * */ 

router.get('/', customerController.homepage)
router.get('/add', customerController.addCustomer)
router.get('/view/:id', customerController.view)

router.get('/edit/:id', customerController.edit)
router.put('/edit/:id', customerController.editPost)
router.post('/add', customerController.postCustomer)
router.delete('/edit/:id', customerController.deleteCustomer)

//search
router.post('/search', customerController.searchCustomer)


module.exports = router