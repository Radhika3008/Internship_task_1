require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

// console.log(process.env.MONGO_URI);

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products", productRoutes);



// MangoDB connectivity 
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:");
    console.error(err);
  });




app.listen(5000, () => {
    console.log("Server Started!!");
})