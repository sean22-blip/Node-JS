// let http = require('http');

// http.createServer(function (req, res) {
//   res.writeHead(200, {'Content-Type': 'text/plain'});
//   res.end('Hello World!');
// }).listen(8080);

import express from "express";
import cors from "cors";
import testRouter from "./route/test.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
const posts = [
  {
    username: "isean",
    title: "post1",
  },
  { username: "mey",
    title: "post2" },
];
app.post("/posts", (req, res) => {
  res.json(posts);
});
app.post("/login", (req, res) => {
  // Authenticate user
  const username = req.body.username;
  const user = { name: username };
  const accessToken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET);
  res.json({ accessToken: accessToken });
});

app.use("/profile", testRouter);

app.listen(port, () => {
  console.log(`server is running at port ${port}`);
});
