const axios = require("axios");

const api = axios.create({
    baseURL: "http://fakestoreapi.com"
});

async function getOrders() {
    const res = await api.get("/orders");
    return res.data
}

module.exports = { getOrders };
