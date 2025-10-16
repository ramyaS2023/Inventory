const Joi = require('joi');


const productSchema = Joi.object({
name: Joi.string().trim().min(1).required(),
category: Joi.string().trim().min(1).required(),
price: Joi.number().greater(0).required(),
stock: Joi.number().integer().min(0).required(),
supplier: Joi.string().allow('', null),
sku: Joi.string().trim().min(1).required(),
});


module.exports = { productSchema };