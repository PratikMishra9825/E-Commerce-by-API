import express from 'express'

import { isAuthenticated } from "../Middleware/Auth.js";
import { addToCart, clearCart, decreaseProductQty, removeProductFromCart, userCart } from '../Controllers/cart.js';

const router = express.Router();

//add to cart
router.post('/add',isAuthenticated,  addToCart);

//get user cart
router.get('/user',isAuthenticated, userCart);

//remove product from cart
router.delete('/remove', isAuthenticated, removeProductFromCart);

//clear cart
router.delete('/clear', isAuthenticated, clearCart);

//decrease qty
router.post('/--qty', isAuthenticated, decreaseProductQty);

export default router;