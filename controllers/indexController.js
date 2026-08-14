const userMessages = require('../models/message')


const index_get = (req,res)=>{
    res.render('index', {
        messages:userMessages,
        title:'Message Board'
        
    });
}
const new_get = (req, res) => {
    res.render('new', {
        title: 'New Message'
    })
}

const new_post = (req, res) => {
    const author = req.body.author;
    const msg = req.body.newMessage;
    userMessages.push({text:msg,user: author, added: new Date()});
    res.redirect('/');
}
const get_details = (req, res) => {
    const index = req.params.id;
    console.log(index);
    const msg = userMessages[index];
    res.json(msg);
}

module.exports = {
    index_get,
    new_get,
    new_post,
    get_details
}