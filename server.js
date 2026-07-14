import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import userRoute from './routes/users.js'
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

const userRoutes = userRoute;

app.use('/users', userRoutes);

app.get('/', (req,res) =>{
    res.json({
        message: 'API rodando!',
        timestamp: new Date().toISOString()
    })
});

const PORT = 3000;

app.listen(PORT, () =>{
    console.log(`API Rodando em http://localhost:${PORT}`)
})

export default app; 


