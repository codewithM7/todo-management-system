const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const User = require("./models/User");
const Todo = require("./models/Todo");
require("dotenv").config();

const app = express();

const PORT = 3000;


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.use(express.static("public"));

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.post("/signup", async (req, res) => {

    try {

        const user = new User(req.body);

        await user.save();

        res.send("Signup Successful");

    } catch (error) {

        console.log(error);

        res.send("Signup Failed");

    }

});

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User not found");
        }

        if (user.password !== password) {
            return res.send("Invalid Password");
        }

        res.send("Login Successful");

    } catch (error) {
        console.log(error);
        res.send("Login Failed");
    }
});

app.post("/todo", async (req, res) => {
    try {

        const todo = new Todo(req.body);

        await todo.save();

        res.send("Todo Added Successfully");

    } catch (error) {
        console.log(error);
        res.send("Failed to Add Todo");
    }
});
app.get("/todos", async (req, res) => {
    try {

        const todos = await Todo.find();

        res.json(todos);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error Fetching Todos"
        });

    }
});
app.put("/todo/:id", async (req, res) => {
    try {

        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({
                message: "Todo Not Found"
            });
        }

        todo.completed = !todo.completed;

        await todo.save();

        res.json(todo);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Update Failed"
        });

    }
});
app.delete("/todo/:id", async (req, res) => {
    try {

        await Todo.findByIdAndDelete(req.params.id);

        res.json({
            message: "Todo Deleted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Delete Failed"
        });

    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});