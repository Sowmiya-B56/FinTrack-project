let categoryChart = null;
let monthlyChart = null;
let analyticsCategoryChart = null;
let analyticsMonthlyChart = null;

class ChartManager {
    static updateCategoryChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (categoryChart) {
            categoryChart.destroy();
        }
        
        const categories = data.map(item => item.category);
        const amounts = data.map(item => item.total);
        
        categoryChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categories,
                datasets: [{
                    data: amounts,
                    backgroundColor: [
                        '#FF6384',
                        '#36A2EB',
                        '#FFCE56',
                        '#4BC0C0',
                        '#9966FF',
                        '#FF9F40',
                        '#66BB6A'
                    ],
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                }
            }
        });
    }

    static updateMonthlyChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (monthlyChart) {
            monthlyChart.destroy();
        }
        
        const months = data.map(item => item.month);
        const expenses = data.map(item => item.expenses);
        const incomes = data.map(item => item.income);
        
        monthlyChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'Expenses',
                        data: expenses,
                        borderColor: '#FF6384',
                        backgroundColor: 'rgba(255, 99, 132, 0.1)',
                        tension: 0.4,
                        fill: true,
                    },
                    {
                        label: 'Income',
                        data: incomes,
                        borderColor: '#36A2EB',
                        backgroundColor: 'rgba(54, 162, 235, 0.1)',
                        tension: 0.4,
                        fill: true,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    }
                }
            }
        });
    }

    static updateAnalyticsCategoryChart(data) {
        const ctx = document.getElementById('analyticsCategoryChart').getContext('2d');
        
        if (analyticsCategoryChart) {
            analyticsCategoryChart.destroy();
        }
        
        const categories = data.map(item => item.category);
        const amounts = data.map(item => item.total);
        
        analyticsCategoryChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: categories,
                datasets: [{
                    label: 'Spending by Category',
                    data: amounts,
                    backgroundColor: '#36A2EB',
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    }
                }
            }
        });
    }

    static updateAnalyticsMonthlyChart(data) {
        const ctx = document.getElementById('analyticsMonthlyChart').getContext('2d');
        
        if (analyticsMonthlyChart) {
            analyticsMonthlyChart.destroy();
        }
        
        const months = data.map(item => item.month);
        const expenses = data.map(item => item.expenses);
        const incomes = data.map(item => item.income);
        
        analyticsMonthlyChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'Expenses',
                        data: expenses,
                        backgroundColor: '#FF6384',
                    },
                    {
                        label: 'Income',
                        data: incomes,
                        backgroundColor: '#36A2EB',
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    }
                }
            }
        });
    }
}