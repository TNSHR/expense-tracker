import { Response } from "express";
import Expense from "../models/Expense";
import { AuthRequest } from "../middleware/auth.middleware";
import mongoose from "mongoose";

// GET /api/expenses - with search, filter, pagination
export const getExpenses = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { search, category, startDate, endDate, page = 1, limit = 10 } = req.query;

    // Build the query object
    const query: Record<string, unknown> = { user: req.userId };

    if (category && category !== "All") {
      query.category = category;
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) (query.date as Record<string, unknown>).$gte = new Date(startDate as string);
      if (endDate) (query.date as Record<string, unknown>).$lte = new Date(endDate as string);
    }

    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const skip = (pageNum - 1) * limitNum;

    const [expenses, total] = await Promise.all([
      Expense.find(query).sort({ date: -1 }).skip(skip).limit(limitNum),
      Expense.countDocuments(query),
    ]);

    res.json({
      expenses,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalExpenses: total,
        hasMore: skip + expenses.length < total,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
};

// GET /api/expenses/summary - dashboard data

export const getExpenseSummary = async (req: AuthRequest, res: Response): Promise<void> => {

  try {
    const userObjectId = new mongoose.Types.ObjectId(req.userId);
   
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    // Total all-time
    const totalResult = await Expense.aggregate([
      { $match: { user: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    // This month
    const monthlyResult = await Expense.aggregate([
      { $match: { user: userObjectId, date: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    // Last month
    const lastMonthResult = await Expense.aggregate([
      {
        $match: {
          user: userObjectId,
          date: { $gte: startOfLastMonth, $lte: endOfLastMonth },
        },
      },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    // By category
    const byCategory = await Expense.aggregate([
      { $match: { user: userObjectId } },
      { $group: { _id: "$category", total: { $sum: "$amount" }, count: { $sum: 1 } } },
      { $sort: { total: -1 } },
    ]);

    // Monthly trend (last 6 months)
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const monthlyTrend = await Expense.aggregate([
      { $match: { user: userObjectId, date: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
          },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    // Recent 5 transactions
    const recentTransactions = await Expense.find({ user: userObjectId })
      .sort({ date: -1 })
      .limit(5);


 

    res.json({
      totalExpenses: totalResult[0]?.total || 0,
      monthlyExpenses: monthlyResult[0]?.total || 0,
      lastMonthExpenses: lastMonthResult[0]?.total || 0,
      byCategory,
      monthlyTrend,
      recentTransactions,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch summary" });
  }
};

// POST /api/expenses
export const createExpense = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, amount, category, description, date } = req.body;

    const expense = await Expense.create({
      user: req.userId,
      title,
      amount,
      category,
      description,
      date: date || new Date(),
    });

    res.status(201).json({ message: "Expense added successfully", expense });
  } catch (error) {
    res.status(500).json({ message: "Failed to create expense" });
  }
};

// PUT /api/expenses/:id
export const updateExpense = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, amount, category, description, date } = req.body;

    const expense = await Expense.findOne({ _id: id, user: req.userId });
    if (!expense) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    expense.title = title || expense.title;
    expense.amount = amount || expense.amount;
    expense.category = category || expense.category;
    expense.description = description;
    expense.date = date || expense.date;

    await expense.save();

    res.json({ message: "Expense updated successfully", expense });
  } catch (error) {
    res.status(500).json({ message: "Failed to update expense" });
  }
};

// DELETE /api/expenses/:id
export const deleteExpense = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const expense = await Expense.findOneAndDelete({ _id: id, user: req.userId });
    if (!expense) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete expense" });
  }
};
