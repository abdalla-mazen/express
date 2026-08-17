// Part1: Node Internals

// Questions 1

// The Event Loop is a mechanism in Node.js that allows it to perform non-blocking asynchronous operations by continuously checking the call stack and callback queues and executing callbacks when the call stack is empty.

// --------------------------------------------------------------------------------------------

// Questions 2

// libuv is a C library used by Node.js to provide asynchronous and non-blocking I/O. It manages the Event Loop, handles operations such as file system and networking, and provides a Thread Pool for certain operations that cannot be performed asynchronously by the operating system.

// --------------------------------------------------------------------------------------------

// Questions 3

// Node.js handles asynchronous operations using the Event Loop and libuv. When an asynchronous operation is initiated, Node.js delegates it to the operating system or libuv's Thread Pool when necessary. Meanwhile, the main JavaScript thread continues executing other code. Once the operation completes, its callback is queued, and the Event Loop executes it when the Call Stack is empty.

// --------------------------------------------------------------------------------------------

// Questions 4

// The Call Stack executes synchronous JavaScript code. The Event Queue holds callbacks that are ready to be executed. The Event Loop continuously checks whether the Call Stack is empty and, if it is, moves callbacks from the appropriate queue to the Call Stack for execution.

// --------------------------------------------------------------------------------------------

// Questions 5

// The Node.js Thread Pool is a set of worker threads managed by libuv that handles certain expensive or blocking operations, such as file system operations, cryptography, compression, and some DNS operations. The default Thread Pool size is 4, and it can be configured using the UV_THREADPOOL_SIZE environment variable.

// --------------------------------------------------------------------------------------------

// Questions 6

// Node.js executes JavaScript on a single main thread. Blocking operations occupy the Call Stack and prevent other JavaScript code from executing. Non-blocking operations are delegated to the OS or libuv, allowing the main thread to continue executing other code. Once the operation completes, its callback is handled by the Event Loop and executed when the Call Stack is available.


// =======================================================================

// Part2: Simple CRUD Operations Using Express.js:

const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");

app.use(express.json());

// Add a new user
app.post("/user", (req, res, next) => {
  const data = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const newUser = {
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
    id: data.users.length + 1,
  };
  console.log(req.body);
  if (data.users.find((user) => user.email == req.body.email)) {
    return res.status(400).json({ message: "user already exists" });
  }

  data.users.push(newUser);
  fs.writeFileSync("users.json", JSON.stringify(data, null, 2));
  return res
    .status(201)
    .json({ message: "user add  successfully", user: req.body });
});

// ------------------------------------------------------------------

// Update User Data

app.patch("/user/:id", (req, res, next) => {
  const data = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const user = data.users.find((user) => user.id == req.params.id);
  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }
  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  user.age = req.body.age || user.age;
  fs.writeFileSync("users.json", JSON.stringify(data, null, 2));

  return res.status(201).json({ message: "user updated successfully" });
});

// ------------------------------------------------------------------

// Delete User

app.delete("/user{/:id}", (req, res, next) => {
  const data = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const id = req.params.id || req.body.id;
  const user = data.users.find((user) => user.id == id);
  if (!user) {
    return res.status(404).json({ message: "user ID not found" });
  }
  const newData = data.users.filter((user) => user.id != id);
  data.users = newData;
  fs.writeFileSync("users.json", JSON.stringify(data, null, 2));
  return res.status(200).json({ message: "user deleted successfully" });
});

// ------------------------------------------------------------------

// Get User By Name

app.get("/user/getByName", (req, res, next) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({
      message: "Name is required",
    });
  }

  const data = JSON.parse(fs.readFileSync("users.json", "utf-8"));

  const user = data.users.find((user) => user.name == name);

  if (!user) {
    return res.status(404).json({
      message: "User name not found",
    });
  }

  return res.status(200).json(user);
});

// ------------------------------------------------------------------

// Get All User

app.get("/user", (req, res, next) => {
  const data = JSON.parse(fs.readFileSync("users.json", "utf-8"));

  if (data.users.length == 0) {
    return res.status(400).json({
      message: "No Users",
    });
  }

  return res.status(200).json(data);
});

// ------------------------------------------------------------------

// Filter users by minimum age

app.get("/user/filter", (req, res, next) => {
  const { minAge } = req.query;
  const data = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const users = data.users.filter((user) => user.age > minAge);

  if (data.users.length == 0) {
    return res.status(400).json({
      message: "Users not found",
    });
  }

  return res.status(200).json(users);
});

// ------------------------------------------------------------------

// get user by id

app.get("/user/:id", (req, res, next) => {
  const data = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const user = data.users.find((user) => user.id == req.params.id);
  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }
  return res.status(200).json(user);
});

// ------------------------------------------------------------------

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});



