// API Base URL - relative path since backend serves frontend
const API_BASE_URL = '/api';

class API {
    // Expenses
    static async getExpenses() {
        const response = await fetch(`${API_BASE_URL}/expenses`);
        return await response.json();
    }

    static async addExpense(expense) {
        const response = await fetch(`${API_BASE_URL}/expenses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(expense),
        });
        return await response.json();
    }

    static async deleteExpense(id) {
        const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
            method: 'DELETE',
        });
        return await response.json();
    }

    // Income
    static async getIncome() {
        const response = await fetch(`${API_BASE_URL}/income`);
        return await response.json();
    }

    static async addIncome(income) {
        const response = await fetch(`${API_BASE_URL}/income`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(income),
        });
        return await response.json();
    }

    static async deleteIncome(id) {
        const response = await fetch(`${API_BASE_URL}/income/${id}`, {
            method: 'DELETE',
        });
        return await response.json();
    }

    // Analytics
    static async getAnalytics() {
        const response = await fetch(`${API_BASE_URL}/analytics`);
        return await response.json();
    }

    // Recent Transactions
    static async getRecentTransactions() {
        const response = await fetch(`${API_BASE_URL}/recent`);
        return await response.json();
    }
}