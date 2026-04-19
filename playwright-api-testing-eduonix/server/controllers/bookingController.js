let bookings = [];
const bookingDetails = require('../../test-data/booking-details.json');

module.exports = {
    create(req, res) {
        const booking = req.body;
        bookings.push(booking);
        return res.json({ booking })
    },
    find(req, res) {
        return res.json({ bookings: bookings })
    },
    findOne(req, res) {
        bookings.push(bookingDetails);
        const bookingIndex = bookings.findIndex(booking => booking.id == req.params.id);
        return res.json({ booking: bookings[bookingIndex] });
    },
    update(req, res) {
        bookings.push(bookingDetails);
        const bookingIndex = bookings.findIndex(booking => booking.id == req.params.id);
        bookings[bookingIndex] = req.body;
        return res.json({ booking: bookings[bookingIndex] });
    },
    delete(req, res) {
        bookings.push(bookingDetails);
        const bookingIndex = bookings.findIndex(booking => booking.id == req.params.id);
        bookings.splice(bookingIndex);
        return res.json({ booking: bookings });
    },
    getBooking(req, res) {
        bookings.push(bookingDetails);
        const bookingIndex = bookings.findIndex(booking => booking.firstName == req.query.firstName);
        return res.json({ booking: bookings[bookingIndex] });
    }
}