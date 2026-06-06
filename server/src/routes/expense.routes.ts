import { Router } from "express";
import {
  getExpenses,
  getExpenseSummary,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expense.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

// All expense routes require authentication
router.use(protect);

router.get("/", getExpenses);
router.get("/summary", getExpenseSummary);
router.post("/", createExpense);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;
