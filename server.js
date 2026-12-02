const express = require('express');
const cors = require('cors');
require('dotenv').config();

const loggerMiddleware =
require('./middleware/logger');

const productRouter =
require('./routes/productRoutes');

const app = express();

const PORT =
process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

app.use(loggerMiddleware);

app.use('/api', productRouter);

app.listen(PORT, ()=>{

    console.log(
        `Serveur actif sur http://localhost:${PORT}`
    );

});