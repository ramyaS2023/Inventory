const express = require('express');
const router = express.Router();
const {
getProducts,
getProductById,
createProduct,
updateProduct,
deleteProduct,
} = require('../controllers/productController');
const { validateProduct } = require('../middleware/validateRequest');


router.route('/').get(getProducts).post(validateProduct, createProduct);
router.route('/:id').get(getProductById).put(validateProduct, updateProduct).delete(deleteProduct);


module.exports = router;