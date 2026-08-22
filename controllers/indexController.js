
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

const new_post =
    [
        validateUser,
        async (req, res) => {
            const errors = validationResult(req);
            if(!errors.isEmpty()) {
                return res.status(400).render('new',{
                    title: 'New Message',
                    errors: errors.array()
                });
            }
            const { author, newMessage } = matchedData(req);
            await db.insertMsg(author, newMessage);
            res.redirect('/');
        }
    ];
const get_details = async (req, res) => {
    const index = req.params.id;
    const msg = await db.getMsgDetails(index);
    res.json(msg);
}

const delete_message = (req,res) => {
    const id = req.params.id;
    db.deleteMsg(id).then(result => res.json({ redirect: '/'})).catch(err => console.log(err));
}

module.exports = {
    index_get,
    new_get,
    new_post,
    get_details,
    delete_message
}