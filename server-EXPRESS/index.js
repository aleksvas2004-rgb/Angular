import express, { json } from 'express';
import { router as apiRouter } from './api/router.js';
import cors from 'cors';
const PORT = process.env.PORT || 6000;
const HOST = process.env.HOST || 'localhost' ;

const app = express();

app.use(json());

app.use(cors());


app.use('/', apiRouter);

app.listen(PORT, HOST,  (req, res) => {
    console.log(`Serwer ${HOST} nasłuchuje na Porcie: ${PORT}`)
})
