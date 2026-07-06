const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const db = require('./database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ========== API ROUTES ==========

// Get all expenses
app.get('/api/expenses', (req, res) => {
  db.all("SELECT * FROM expenses ORDER BY date DESC", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Add expense
app.post('/api/expenses', (req, res) => {
  const { amount, category, description, date } = req.body;
  
  if (!amount || !category || !date) {
    res.status(400).json({ error: 'Amount, category, and date are required' });
    return;
  }
  
  db.run(
    "INSERT INTO expenses (amount, category, description, date) VALUES (?, ?, ?, ?)",
    [amount, category, description, date],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, message: 'Expense added successfully' });
    }
  );
});

// Delete expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  
  db.run("DELETE FROM expenses WHERE id = ?", id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Expense not found' });
      return;
    }
    res.json({ message: 'Expense deleted successfully' });
  });
});

// Get all income
app.get('/api/income', (req, res) => {
  db.all("SELECT * FROM income ORDER BY date DESC", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Add income
app.post('/api/income', (req, res) => {
  const { amount, source, description, date } = req.body;
  
  if (!amount || !source || !date) {
    res.status(400).json({ error: 'Amount, source, and date are required' });
    return;
  }
  
  db.run(
    "INSERT INTO income (amount, source, description, date) VALUES (?, ?, ?, ?)",
    [amount, source, description, date],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, message: 'Income added successfully' });
    }
  );
});

// Delete income
app.delete('/api/income/:id', (req, res) => {
  const { id } = req.params;
  
  db.run("DELETE FROM income WHERE id = ?", id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Income not found' });
      return;
    }
    res.json({ message: 'Income deleted successfully' });
  });
});

// Get analytics data
app.get('/api/analytics', (req, res) => {
  const analytics = {};
  
  // Get total expenses
  db.get("SELECT SUM(amount) as total FROM expenses", (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    analytics.totalExpenses = result.total || 0;
    
    // Get total income
    db.get("SELECT SUM(amount) as total FROM income", (err, result) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      analytics.totalIncome = result.total || 0;
      analytics.balance = analytics.totalIncome - analytics.totalExpenses;
      
      // Get expenses by category
      db.all(
        "SELECT category, SUM(amount) as total FROM expenses GROUP BY category ORDER BY total DESC",
        (err, rows) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          analytics.expensesByCategory = rows;
          
          // Get monthly data
          db.all(
            `SELECT 
              strftime('%Y-%m', date) as month,
              SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expenses,
              SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income
            FROM (
              SELECT date, amount, 'expense' as type FROM expenses
              UNION ALL
              SELECT date, amount, 'income' as type FROM income
            )
            GROUP BY month
            ORDER BY month DESC
            LIMIT 6`,
            (err, rows) => {
              if (err) {
                res.status(500).json({ error: err.message });
                return;
              }
              analytics.monthlyData = rows.reverse();
              res.json(analytics);
            }
          );
        }
      );
    });
  });
});

// Get recent transactions
app.get('/api/recent', (req, res) => {
  const query = `
    SELECT id, amount, category as type, description, date, 'expense' as transaction_type 
    FROM expenses
    UNION ALL
    SELECT id, amount, source as type, description, date, 'income' as transaction_type 
    FROM income
    ORDER BY date DESC
    LIMIT 10
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 FinTrack Server Running\n`);
  console.log(`\x1b[36m📱 Frontend: \x1b[4m\x1b[35mhttp://localhost:${PORT}\x1b[0m`);
  console.log(`\x1b[36m📡 API: \x1b[4m\x1b[35mhttp://localhost:${PORT}/api\x1b[0m`);
  console.log(`\x1b[32m✅ Database: SQLite (fintrack.db)\x1b[0m\n`);
  
  // For Windows PowerShell to show clickable link
  console.log(`\x1b[33m👉 Press Ctrl + Click on the link above to open!\x1b[0m\n`);
});