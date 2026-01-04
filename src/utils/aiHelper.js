// AI and automation utilities

// Keyword-based auto-categorization for expenses
const categoryKeywords = {
  food: ['restaurant', 'cafe', 'coffee', 'lunch', 'dinner', 'breakfast', 'grocery', 'food', 'pizza', 'burger', 'meal'],
  transport: ['uber', 'lyft', 'taxi', 'bus', 'metro', 'subway', 'gas', 'fuel', 'parking', 'car', 'train', 'flight'],
  utilities: ['electricity', 'water', 'internet', 'phone', 'mobile', 'bill', 'utility'],
  entertainment: ['movie', 'netflix', 'spotify', 'gaming', 'concert', 'theatre', 'streaming', 'subscription'],
  shopping: ['amazon', 'mall', 'store', 'clothes', 'shoes', 'fashion', 'electronics'],
  health: ['doctor', 'hospital', 'pharmacy', 'medicine', 'gym', 'fitness', 'dental', 'medical'],
  education: ['book', 'course', 'school', 'college', 'tuition', 'learning', 'udemy'],
  housing: ['rent', 'mortgage', 'maintenance', 'repair', 'furniture', 'home'],
  salary: ['salary', 'paycheck', 'wage', 'income', 'bonus'],
  freelance: ['freelance', 'contract', 'project', 'client', 'consulting'],
  investment: ['dividend', 'interest', 'investment', 'returns', 'stock']
};

// Auto-categorize based on description keywords
const autoCategorize = (description) => {
  if (!description) return 'other';
  
  const lowerDesc = description.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (lowerDesc.includes(keyword)) {
        return category;
      }
    }
  }
  
  return 'other';
};

// Generate saving tips based on spending patterns
const getSavingTips = (summary, transactions) => {
  const tips = [];
  
  // Check if spending more than earning
  if (summary.totalExpenses > summary.totalIncome) {
    tips.push({
      priority: 'high',
      tip: `You're spending ₹${summary.totalExpenses - summary.totalIncome} more than you earn. Consider reducing non-essential expenses.`
    });
  }

  // Analyze category breakdown
  const breakdown = summary.categoryBreakdown;
  
  // Food spending tip
  if (breakdown.food && breakdown.food.percentage > 30) {
    tips.push({
      priority: 'medium',
      tip: `Food expenses are ${breakdown.food.percentage}% of your spending. Try meal prepping or cooking at home to save more.`
    });
  }

  // Entertainment spending tip
  if (breakdown.entertainment && breakdown.entertainment.percentage > 20) {
    tips.push({
      priority: 'medium',
      tip: `Entertainment is ${breakdown.entertainment.percentage}% of expenses. Review subscriptions for unused services.`
    });
  }

  // Shopping spending tip
  if (breakdown.shopping && breakdown.shopping.percentage > 25) {
    tips.push({
      priority: 'medium',
      tip: `Shopping accounts for ${breakdown.shopping.percentage}% of expenses. Try the 24-hour rule before making purchases.`
    });
  }

  // General savings suggestion
  const savingsRate = summary.totalIncome > 0 
    ? ((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100 
    : 0;
  
  if (savingsRate < 20 && savingsRate >= 0) {
    tips.push({
      priority: 'low',
      tip: `Your savings rate is ${Math.round(savingsRate)}%. Aim for at least 20% savings each month.`
    });
  } else if (savingsRate >= 20) {
    tips.push({
      priority: 'info',
      tip: `Great job! You're saving ${Math.round(savingsRate)}% of your income. Consider investing the surplus.`
    });
  }

  // Check for frequent small transactions
  const smallTransactions = transactions.filter(t => t.type === 'expense' && t.amount < 100);
  if (smallTransactions.length > 20) {
    const total = smallTransactions.reduce((sum, t) => sum + t.amount, 0);
    tips.push({
      priority: 'low',
      tip: `You have ${smallTransactions.length} small transactions totaling ₹${total}. Small expenses add up - track them carefully.`
    });
  }

  // No tips? Add a positive message
  if (tips.length === 0) {
    tips.push({
      priority: 'info',
      tip: 'Your spending habits look healthy! Keep up the good work.'
    });
  }

  return tips.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2, info: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
};

// Suggest budget based on income and historical spending
const suggestBudget = (monthlyIncome, historicalSpending) => {
  const suggestion = {
    monthlyGoal: Math.round(monthlyIncome * 0.8), // Suggest spending 80%
    savingsTarget: Math.round(monthlyIncome * 0.2), // Save 20%
    categories: {}
  };

  // Calculate average spending per category
  if (historicalSpending.categoryBreakdown) {
    for (const [category, data] of Object.entries(historicalSpending.categoryBreakdown)) {
      // Suggest slightly lower than historical
      suggestion.categories[category] = Math.round(data.amount * 0.9);
    }
  }

  return suggestion;
};

module.exports = {
  autoCategorize,
  getSavingTips,
  suggestBudget
};

