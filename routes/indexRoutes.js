const { Router } = require('express');
const indexController = require('../controllers/indexController');
const indexRouter = Router();

indexRouter.get('/',  indexController.index_get);
indexRouter.get('/new', indexController.new_get);
indexRouter.post('/new', indexController.new_post);
indexRouter.get('/detail/:id', indexController.get_details);
module.exports = indexRouter;
