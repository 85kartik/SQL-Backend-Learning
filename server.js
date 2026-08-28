const express = require("express");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const connectDB = require("./config/db");
require("./config/firebase");

const authMiddleware = require("./middleware/authMiddleware");

const userRoutes = require("./routes/userRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

const limiter = rateLimit({
    windowMs: 2 * 60 * 1000,
    limit: 200
});

app.use("/api", limiter);

app.use("/api/users", authMiddleware, userRoutes);
app.use("/api", authMiddleware, expenseRoutes);

app.get("/", (req, res) => {
    res.send("API is running");
});

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.log("Server failed:", error);
        process.exit(1);
    }
};

startServer();