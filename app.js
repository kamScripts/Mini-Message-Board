require('dotenv').config();

const express = require('express');
const indexRoutes = require('./routes/indexRoutes');

const app = express();

app.listen(process.env.PORT);
//middlewares

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.use('/',indexRoutes);

app.use((req,res)=>{
    res.status(404).render('404', {title:'404'});
});