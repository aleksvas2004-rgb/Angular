import { akcje } from "./akcje.js";
import express from 'express';
const app = express();
const port = process.env.PORT || 3001;

import bodyParser from 'body-parser';
import cors from 'cors';

import {Router} from 'express';

app.use(bodyParser.json());
app.use(cors());


const router = Router();


router.get('/api/read_k', akcje.read_kategorie);
router.get('/api/read_u', akcje.read_uzytkowniki);
router.get('/api/read_o/:kategoria', akcje.read_ogloszenia);
router.post('/api/create', akcje.create_ogloszenie);


export {router};