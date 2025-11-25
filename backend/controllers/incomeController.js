const XLSX = require('xlsx');
const Income = require('../models/Income');

//add income source
exports.addIncome = async (req, res) => {
    const userId = req.user.id;
    try {
        const { icon, source, amount, date } = req.body;

        //validation check for missing fields
        if (!source || !amount || !date) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }
        const newIncome = new Income({
            userId,
            icon,
            source,
            amount,
            date: new Date(date)
        });
        await newIncome.save();
        res.status(200).json(newIncome);
    }catch (error) {
        res.status(500).json({ message: 'Error adding income source', error: error.message });
    }
};

//get all income sources
exports.getAllIncomes = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({ userId }).sort({ date: -1 });
        res.json(income);
    }catch (error) {
        res.status(500).json({ message: 'Error fetching income sources', error: error.message });
    }
};

//delete income source
exports.deleteIncome = async (req, res) => {

    try {
         await Income.findByIdAndDelete(req.params.id);
        res.json({ message: 'Income source deleted successfully' });
    }catch (error) {
        res.status(500).json({ message: 'Error deleting income source', error: error.message });
    }
};

//download income sources as excel
exports.downloadIncomExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({ userId }).sort({ date: -1 });
        //prepare data for excel
        const data = income.map(item => ({
            Source: item.source,
            Amount: item.amount,
            Date: item.date.toISOString().split('T')[0],
        }));

        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(wb, ws, 'Incomes');

        const filename='incomes.xlsx'
        XLSX.writeFile(wb, filename);

        res.download(filename);
    }catch (error) {
        res.status(500).json({ message: 'Error downloading income sources', error: error.message });
    }
};