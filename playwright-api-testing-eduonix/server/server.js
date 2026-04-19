const express = require('express');
const app = express();
const PORT = 3000;
const bookingRouter = require('./routes/bookingRouter');

app.use(express.json());
app.use('/booking', bookingRouter);

app.get('/', (req, res) => {
    return res.send({ msg: 'Hello World' })
});


app.listen(PORT, () => {
    console.log(`server is running at port ${PORT}`)
});