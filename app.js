const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const setupSwagger = require("./swagger");

const authRoutes = require("./routes/auth.routes");
const accountRoutes = require("./routes/account.routes");
const memberRoutes = require("./routes/member.routes");
const logRoutes = require("./routes/log.routes");
const destinationRoutes = require("./routes/destination.routes");
const serverRoutes = require("./routes/data.routes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/auth", authRoutes);
app.use("/accounts", accountRoutes);
app.use("/members", memberRoutes);
app.use("/logs",logRoutes);
app.use("/destinations",destinationRoutes);
app.use("/server",serverRoutes);

setupSwagger(app);

module.exports = app;
