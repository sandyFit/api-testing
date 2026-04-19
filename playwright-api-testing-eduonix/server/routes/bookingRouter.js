const express = require('express');

const bookingController = require('../controllers/bookingController');
const bookingRouter = express.Router();

bookingRouter.post('/', bookingController.create);
bookingRouter.get('/', bookingController.find);
bookingRouter.get('/:id', bookingController.findOne);
bookingRouter.put('/:id', bookingController.update);
bookingRouter.delete('/:id', bookingController.delete);

module.exports = bookingRouter;