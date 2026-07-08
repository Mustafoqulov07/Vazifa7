import { Router } from "express";
import product from "../controller/products.controller.js";


const router = Router();

router
    .get('/',product.getData)
    .get('/:id',product.getByID)
    .post('/',product.createData)
    .patch('/:id',product.updateData)
    .delete('/:id',product.deleteData)

export default router