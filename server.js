const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = './expenses.json';

function readExpenses() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

app.get('/expenses', (req, res) => {
  res.json(readExpenses());
});

app.post('/expenses', (req, res) => {
  const expenses = readExpenses();
  const newExpense = { id: Date.now(), title: req.body.title, amount: req.body.amount };
  expenses.push(newExpense);
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2));
  res.json(newExpense);
});

app.delete('/expenses/:id', (req, res) => {
  let expenses = readExpenses();
  expenses = expenses.filter(item => item.id != req.params.id);
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2));
  res.json({ success: true });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});