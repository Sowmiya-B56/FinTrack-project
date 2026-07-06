const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'fintrack.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Create expenses table
  db.run(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create income table
  db.run(`
    CREATE TABLE IF NOT EXISTS income (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      source TEXT NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Insert sample data if tables are empty
  db.get("SELECT COUNT(*) as count FROM expenses", (err, result) => {
    if (err) {
      console.error('Error checking expenses:', err);
      return;
    }
    if (result.count === 0) {
      const sampleExpenses = [
        [50.00, 'Food', 'Groceries', '2024-01-15'],
        [30.00, 'Transport', 'Uber ride', '2024-01-16'],
        [100.00, 'Shopping', 'Clothes', '2024-01-17'],
        [25.00, 'Entertainment', 'Movie ticket', '2024-01-18'],
        [200.00, 'Bills', 'Electricity bill', '2024-01-19'],
        [75.00, 'Food', 'Restaurant dinner', '2024-01-20'],
        [40.00, 'Transport', 'Gas', '2024-01-21']
      ];
      
      const insertExpense = db.prepare("INSERT INTO expenses (amount, category, description, date) VALUES (?, ?, ?, ?)");
      sampleExpenses.forEach(expense => {
        insertExpense.run(expense);
      });
      insertExpense.finalize();
      console.log('✅ Sample expenses added');
    }
  });

  db.get("SELECT COUNT(*) as count FROM income", (err, result) => {
    if (err) {
      console.error('Error checking income:', err);
      return;
    }
    if (result.count === 0) {
      const sampleIncome = [
        [3000.00, 'Salary', 'Monthly salary', '2024-01-01'],
        [500.00, 'Freelance', 'Web development project', '2024-01-10'],
        [200.00, 'Investment', 'Stock dividends', '2024-01-15']
      ];
      
      const insertIncome = db.prepare("INSERT INTO income (amount, source, description, date) VALUES (?, ?, ?, ?)");
      sampleIncome.forEach(income => {
        insertIncome.run(income);
      });
      insertIncome.finalize();
      console.log('✅ Sample income added');
    }
  });
});

module.exports = db;