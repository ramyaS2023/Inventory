const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require("./routes/authRoutes.js")


dotenv.config();


const app = express();


connectDB();



app.use(helmet());
app.use(express.json());

app.use(
  cors({
    origin: [
      process.env.FORNT_END_URI
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);


if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));


// rate limit
const limiter = rateLimit({
windowMs: 15 * 60 * 1000, 
max: 100, 
});
app.use(limiter);


// routes
app.use("/api/auth", authRoutes);
app.use('/api/products', productRoutes);



app.get('/', (req, res) => res.send('Product Inventory API is running'));


app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



