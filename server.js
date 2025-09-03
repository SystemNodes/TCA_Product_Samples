const express = require('express');
require('./config/database');
const PORT = process.env.PORT;
const productRouter = require('./Routers/productRouter')
const app = express();

app.use(express.json());

app.use(productRouter);

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`);
});
