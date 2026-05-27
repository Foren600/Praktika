import express from 'express';
import Product from '../models/productModel.js';
import data from '../data.js';

const productRouter = express.Router();

productRouter.get('/', async (req, res) => {
    const products = await Product.find({});
    if (products.length > 0) {
        return res.send(products);
    }
    res.send(data.products);
});

productRouter.get('/:slug', async (req, res) => {
    const product = (await Product.findOne({ slug: req.params.slug })) || data.products.find((x) => x.slug === req.params.slug);
    if (product) {
        res.send(product);
    } else {
        res.status(404).send({ message: 'Product Not Found' });
    }
});

productRouter.get('/id/:id', async (req, res) => {
    const product = (await Product.findById(req.params.id)) || data.products.find((x) => x._id === req.params.id);
    if (product) {
        res.send(product);
    } else {
        res.status(404).send({ message: 'Product Not Found' });
    }
});

export default productRouter;