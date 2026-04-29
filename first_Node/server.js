// const { log } = require("console");
// const http = require("http");
import { log } from "console";
import http from "http";

const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 25,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    name: "Keyboard",
    price: 45,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    name: "Headphones",
    price: 60,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 4,
    name: "Monitor",
    price: 150,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 5,
    name: "USB Cable",
    price: 10,
    image: "https://via.placeholder.com/150",
  },
];

const app = http.createServer((req, res) => {
  if (req.url == "/products") {
    log(req.headers);
    res.end(JSON.stringify(products));
  }
});

app.listen(5000, () => {
  log("connected to server");
});
