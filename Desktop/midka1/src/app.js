const express = require('express');
const dotenv = require('dotenv');
const fileRouter = require('./router/fileRouter.js');
dotenv.config();
const app = express();

app.use('/file', fileRouter);

app.listen(process.env.PORT);