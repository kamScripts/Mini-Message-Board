
const userMessages = require('../models/message');
const db = require("../db/queries");
const { body, validationResult, matchedData } = require('express-validator');
const validateUser = [
    body('author')
    .trim()
    .isAlpha()
    .notEmpty(),
    body('newMessage')
    .trim()
    .notEmpty()
    .escape()

];


async function index_get(req,res) {
    const msgs = await db.getAllmessages();
    res.render('index', {
        messages:msgs,
        title:'Message Board'
    });
}
const new_get = (req, res) => {
    res.render('new', {
        title: 'New Message'
    })
}

const new_post =  /*{
    const author = req.body.author;
    const msg = req.body.newMessage;
    userMessages.push({text:msg,user: author, added: new Date()});
    res.redirect('/');
}*/
    [
        validateUser,
        (req, res) => {
            const errors = validationResult(req);
            if(!errors.isEmpty()) {
                return res.status(400).render('new',{
                    title: 'New Message',
                    errors: errors.array()
                });
            }
            const { author, newMessage } = matchedData(req);
            userMessages.push({text:newMessage,user: author, added: new Date()});
            res.redirect('/');
        }
    ];
const get_details = (req, res) => {
    const index = req.params.id;
    const msg = userMessages[index];
    res.json(msg);
}

module.exports = {
    index_get,
    new_get,
    new_post,
    get_details
}