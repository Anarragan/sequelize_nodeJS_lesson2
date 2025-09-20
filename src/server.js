import express from 'express';
import 'dotenv/config';
import database from './config/dataBase.js'
import router from './routes/router.js';

const app = express()


// TESTING ENDPOINT
app.get('/testing', (req, res) => {
    res.status(200).send('Nice')
})

app.use('/api/v1', router);

app.listen(process.env.PORT, (error) => {
    if (!error){
        console.log('App runing on http://localhost:'+process.env.PORT)
        database.authenticate();
    }
})

app.use(express.static('public'))