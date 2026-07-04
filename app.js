const express = require('express');
const dotenv = require('dotenv');
const productRoutes = require('./routes/products');
const requestLogger = require('./middleware/logger');
const app = express();

app.use(express.json());
app.use(requestLogger);

dotenv.config();

const port = process.env.PORT || 3001;

app.use(express.json());

app.use('/api/products', productRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({message: "Internal Server Error"});
})

app.listen(port, ()=> {
    console.log(`${process.env.SERVICE_NAME} running on http://localhost:${port}`);
});