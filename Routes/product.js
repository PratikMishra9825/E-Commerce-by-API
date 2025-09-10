import express from 'express'
import { addProduct, deleteProductById, getAllProducts, getSpecificProductById, updateProductById } from '../Controllers/product.js';

const router = express.Router();

router.post('/add', addProduct);

router.get('/all', getAllProducts);

router.get('/:id', getSpecificProductById );

router.put('/:id', updateProductById);

router.delete('/:id', deleteProductById)

export default router;

