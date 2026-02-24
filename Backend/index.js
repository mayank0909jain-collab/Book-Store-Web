const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const userRoutes = require("./routes/user.routes");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODBURI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/api/data", (req,res)=>{
  res.json({msg:"backend working"});
});

app.use("/api/user", userRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log("Server running on port", PORT));