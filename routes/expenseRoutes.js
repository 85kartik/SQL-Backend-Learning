const express = require("express");

const router = express.Router();

const {
    createExpense,
    getExpense,
    deleteExpense,
    editExpense
} = require("../controllers/expenseController");

router.post("/expenses", createExpense);

router.get("/expenses/:id", getExpense);

router.put("/expenses/:id", editExpense);

router.delete("/expenses/:id", deleteExpense);

module.exports = router ;