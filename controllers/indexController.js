const userMessages = require('../models/message')


const index_get = (req,res)=>{
    res.render('index', {messages:userMessages, title:'Message Board', message:'Mini Message Board'})
}

module.exports = {
    index_get
}