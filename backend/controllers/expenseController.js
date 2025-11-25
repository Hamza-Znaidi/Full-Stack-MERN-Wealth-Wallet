const XLSX = require('xlsx');
const Expense = require('../models/Expense');

// add expense
exports.addExpense = async (req, res) => {
    const userId = req.user.id;
    try {
        const { icon, category, amount, date } = req.body;

        // validation check for missing fields
        if (!category || !amount || !date) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }
        const newExpense = new Expense({
            userId,
            icon,
           category,
            amount,
            date: new Date(date)
        });
        await newExpense.save();
        res.status(200).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: 'Error adding expense', error: error.message });
    }
};

// get all expenses
exports.getAllExpenses = async (req, res) => {
    const userId = req.user.id;
    try {
        const expenses = await Expense.find({ userId }).sort({ date: -1 });
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching expenses', error: error.message });
    }
};

// delete expense
exports.deleteExpense = async (req, res) => {
    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.json({ message: 'Expense deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting expense', error: error.message });
    }
};

// download expenses as excel
exports.downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const expenses = await Expense.find({ userId }).sort({ date: -1 });
        // prepare data for excel
        const data = expenses.map(item => ({
            category: item.category,
            Amount: item.amount,
            Date: item.date ? item.date.toISOString().split('T')[0] : ''
        }));

        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(wb, ws, 'Expenses');

        const filename = 'expenses.xlsx';
        XLSX.writeFile(wb, filename);
        res.download(filename);
    } catch (error) {
        res.status(500).json({ message: 'Error downloading expenses', error: error.message });
    }
};