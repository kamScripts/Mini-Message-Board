require('dotenv').config();

const express = require('express');
const indexRoutes = require('./routes/indexRoutes');

const app = express();


//middlewares

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.use('/',indexRoutes);

app.use((req,res)=>{
    res.status(404).render('404', {title:'404'});
});
app.listen(process.env.PORT);