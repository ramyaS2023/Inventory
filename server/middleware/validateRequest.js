const { productSchema } = require('../validators/productValidator');


const validateProduct = (req, res, next) => {
const { error } = productSchema.validate(req.body, { abortEarly: false });
if (error) {
const errors = error.details.map((d) => d.message);
return res.status(400).json({ message: 'Validation error', errors });
}
next();
};


module.exports = { validateProduct };