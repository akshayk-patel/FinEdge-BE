// Analytics and reporting utilities

// Calculate total income, expenses, and balance
const getSummary = (transactions) => {
  const summary = {
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    transactionCount: transactions.length,
    categoryBreakdown: {}
  };

  for (const t of transactions) {
    if (t.type === 'income') {
      summary.totalIncome += t.amount;
    } else if (t.type === 'expense') {
      summary.totalExpenses += t.amount;
      
      // Category breakdown for expenses
      if (!summary.categoryBreakdown[t.category]) {
        summary.categoryBreakdown[t.category] = 0;
      }
      summary.categoryBreakdown[t.category] += t.amount;
    }
  }

  summary.balance = summary.totalIncome - summary.totalExpenses;
  
  // Calculate percentage for each category
  for (const category in summary.categoryBreakdown) {
    const amount = summary.categoryBreakdown[category];
    summary.categoryBreakdown[category] = {
      amount,
      percentage: summary.totalExpenses > 0 
        ? Math.round((amount / summary.totalExpenses) * 100) 
        : 0
    };
  }

  return summary;
};

// Get monthly trends
const getMonthlyTrends = (transactions) => {
  const monthlyData = {};

  for (const t of transactions) {
    const date = new Date(t.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: monthKey,
        income: 0,
        expenses: 0,
        balance: 0,
        transactionCount: 0
      };
    }

    monthlyData[monthKey].transactionCount++;

    if (t.type === 'income') {
      monthlyData[monthKey].income += t.amount;
    } else {
      monthlyData[monthKey].expenses += t.amount;
    }
  }

  // Calculate balance and sort by month
  const trends = Object.values(monthlyData)
    .map(m => ({
      ...m,
      balance: m.income - m.expenses
    }))
    .sort((a, b) => a.month.localeCompare(b.month));

  return {
    months: trends,
    averageIncome: trends.length > 0 
      ? Math.round(trends.reduce((sum, m) => sum + m.income, 0) / trends.length) 
      : 0,
    averageExpenses: trends.length > 0 
      ? Math.round(trends.reduce((sum, m) => sum + m.expenses, 0) / trends.length) 
      : 0
  };
};

// Filter transactions by category
const filterByCategory = (transactions, category) => {
  return transactions.filter(t => t.category === category);
};

// Filter transactions by date range
const filterByDateRange = (transactions, startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  return transactions.filter(t => {
    const date = new Date(t.date);
    return date >= start && date <= end;
  });
};

// Get top spending categories
const getTopCategories = (transactions, limit = 5) => {
  const categoryTotals = {};

  for (const t of transactions) {
    if (t.type === 'expense') {
      if (!categoryTotals[t.category]) {
        categoryTotals[t.category] = 0;
      }
      categoryTotals[t.category] += t.amount;
    }
  }

  return Object.entries(categoryTotals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
};

module.exports = {
  getSummary,
  getMonthlyTrends,
  filterByCategory,
  filterByDateRange,
  getTopCategories
};

