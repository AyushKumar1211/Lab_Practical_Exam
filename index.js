const express = require("express");
const app = express();
const studentRoutes = require("./src/studentRoutes");
app.use(express.json());
app.use("/students", studentRoutes);
app.listen(3000, () => {
    console.log("Server running on port 3000/students");
});