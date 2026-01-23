const express = require("express");
const { sequelize } = require("./src/models");
require("dotenv").config();
const cors = require("cors");
const path = require("path");

const routes =require('./src/routes/index')

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://localhost:3001",
    "https://find-venue-vendor-dashboard.vercel.app",
    "https://find-venue-admin-dashboard.vercel.app",
    "https://www.findvenue.in",
    "https://vendor.findvenue.in",
    "https://administrator.findvenue.in",
    "https://find-venue-website.vercel.app",
    "https://2429gq5d-3000.inc1.devtunnels.ms",
  ],
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));


app.get("/", (req, res, next) => {
  res.send("Server is Running.....");
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/v1", routes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(err.status || 500)
    .json({ success: false, message: err.message || "Server side error" });
});

// sequelize
//   .sync({ alter: true })
//   .then(() => {
//     console.log("db synchronized");
//   })
//   .catch((err) => console.log(err));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`server is running on ${PORT}`));
