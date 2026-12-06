const STORAGE_KEYS = {
  transactions: "smartspend_transactions",
  budget: "smartspend_budget",
  savingsGoal: "smartspend_savings_goal",
  darkMode: "smartspend_dark_mode",
};

const categories = [
  { value: "Food", icon: "🍔" },
  { value: "Travel", icon: "🚌" },
  { value: "Shopping", icon: "🛍️" },
  { value: "Education", icon: "📚" },
  { value: "Bills", icon: "💡" },
  { value: "Health", icon: "🏥" },
  { value: "Entertainment", icon: "🎬" },
  { value: "Rent", icon: "🏠" },
  { value: "Salary", icon: "💼" },
  { value: "Freelance", icon: "💻" },
  { value: "Gift", icon: "🎁" },
  { value: "Other", icon: "📌" },
];

const insightStyles = [
  { gradient: "linear-gradient(135deg, #2563eb, #06b6d4)", icon: "🤖" },
  { gradient: "linear-gradient(135deg, #10b981, #059669)", icon: "📈" },
  { gradient: "linear-gradient(135deg, #f59e0b, #f97316)", icon: "💡" },
  { gradient: "linear-gradient(135deg, #ec4899, #8b5cf6)", icon: "🎯" },
];

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const els = {
  loader: document.getElementById("loader"),
  themeToggle: document.getElementById("themeToggle"),
  themeToggleIcon: document.querySelector(".theme-toggle__icon"),
  themeToggleText: document.querySelector(".theme-toggle__text"),
  navToggle: document.getElementById("navToggle"),
  siteNav: document.getElementById("siteNav"),
  navLinks: document.querySelectorAll(".nav__link"),
  transactionForm: document.getElementById("transactionForm"),
  budgetForm: document.getElementById("budgetForm"),
  savingsForm: document.getElementById("savingsForm"),
  formMessage: document.getElementById("formMessage"),
  title: document.getElementById("title"),
  amount: document.getElementById("amount"),
  type: document.getElementById("type"),
  category: document.getElementById("category"),
  date: document.getElementById("date"),
  notes: document.getElementById("notes"),
  budgetAmount: document.getElementById("budgetAmount"),
  goalName: document.getElementById("goalName"),
  goalTarget: document.getElementById("goalTarget"),
  goalSaved: document.getElementById("goalSaved"),
  searchInput: document.getElementById("searchInput"),
  filterType: document.getElementById("filterType"),
  filterCategory: document.getElementById("filterCategory"),
  sortTransactions: document.getElementById("sortTransactions"),
  transactionsList: document.getElementById("transactionsList"),
  insightsGrid: document.getElementById("insightsGrid"),
  categoryChart: document.getElementById("categoryChart"),
  incomeBar: document.getElementById("incomeBar"),
  expenseBar: document.getElementById("expenseBar"),
  incomeBarValue: document.getElementById("incomeBarValue"),
  expenseBarValue: document.getElementById("expenseBarValue"),
  budgetProgress: document.getElementById("budgetProgress"),
  budgetValue: document.getElementById("budgetValue"),
  spentValue: document.getElementById("spentValue"),
  remainingBudget: document.getElementById("remainingBudget"),
  budgetUsage: document.getElementById("budgetUsage"),
  budgetStatus: document.getElementById("budgetStatus"),
  budgetRing: document.getElementById("budgetRing"),
  budgetRingLabel: document.getElementById("budgetRingLabel"),
  budgetRingMessage: document.getElementById("budgetRingMessage"),
  goalTitle: document.getElementById("goalTitle"),
  goalTargetValue: document.getElementById("goalTargetValue"),
  goalSavedValue: document.getElementById("goalSavedValue"),
  goalRemaining: document.getElementById("goalRemaining"),
  goalProgressText: document.getElementById("goalProgressText"),
  goalStatus: document.getElementById("goalStatus"),
  goalRing: document.getElementById("goalRing"),
  goalRingLabel: document.getElementById("goalRingLabel"),
  goalChartRing: document.getElementById("goalChartRing"),
  goalChartLabel: document.getElementById("goalChartLabel"),
  goalChartMessage: document.getElementById("goalChartMessage"),
  totalBalance: document.getElementById("totalBalance"),
  totalIncome: document.getElementById("totalIncome"),
  totalExpenses: document.getElementById("totalExpenses"),
  totalSavings: document.getElementById("totalSavings"),
  monthlyBudgetCard: document.getElementById("monthlyBudgetCard"),
  heroBalance: document.getElementById("heroBalance"),
  heroSavingsRate: document.getElementById("heroSavingsRate"),
  heroHealthScore: document.getElementById("heroHealthScore"),
  reportIncome: document.getElementById("reportIncome"),
  reportExpenses: document.getElementById("reportExpenses"),
  reportBalance: document.getElementById("reportBalance"),
  reportTopCategory: document.getElementById("reportTopCategory"),
  reportSavingsPercent: document.getElementById("reportSavingsPercent"),
  reportBudgetStatus: document.getElementById("reportBudgetStatus"),
  reportCount: document.getElementById("reportCount"),
  reportHealthScore: document.getElementById("reportHealthScore"),
  healthBanner: document.getElementById("healthBanner"),
  downloadReport: document.getElementById("downloadReport"),
  resetData: document.getElementById("resetData"),
  backToTop: document.getElementById("backToTop"),
  toastContainer: document.getElementById("toastContainer"),
  openQuickTips: document.getElementById("openQuickTips"),
  tipsModal: document.getElementById("tipsModal"),
  closeModal: document.getElementById("closeModal"),
  budgetRingMessage: document.getElementById("budgetRingMessage"),
  goalChartMessage: document.getElementById("goalChartMessage"),
};

const state = {
  transactions: loadJSON(STORAGE_KEYS.transactions, []),
  budget: Number(localStorage.getItem(STORAGE_KEYS.budget)) || 0,
  savingsGoal: loadJSON(STORAGE_KEYS.savingsGoal, { name: "", target: 0, saved: 0 }),
  darkMode: localStorage.getItem(STORAGE_KEYS.darkMode) === "true",
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(state.transactions));
  localStorage.setItem(STORAGE_KEYS.budget, String(state.budget));
  localStorage.setItem(STORAGE_KEYS.savingsGoal, JSON.stringify(state.savingsGoal));
  localStorage.setItem(STORAGE_KEYS.darkMode, String(state.darkMode));
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatCurrency(value) {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

function getCategoryMeta(name) {
  return categories.find((category) => category.value === name) || categories[categories.length - 1];
}

function populateCategoryDropdowns() {
  const options = ['<option value="">Select category</option>']
    .concat(categories.map(({ value, icon }) => `<option value="${value}">${icon} ${value}</option>`))
    .join("");
  const filterOptions = ['<option value="all">All Categories</option>']
    .concat(categories.map(({ value, icon }) => `<option value="${value}">${icon} ${value}</option>`))
    .join("");

  els.category.innerHTML = options;
  els.filterCategory.innerHTML = filterOptions;
}

function setDefaultDate() {
  els.date.value = new Date().toISOString().split("T")[0];
}

function calculateTotals() {
  const totalIncome = state.transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const totalExpenses = state.transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const balance = totalIncome - totalExpenses;
  const savings = Math.max(balance, 0);
  return { totalIncome, totalExpenses, balance, savings };
}

function getExpenseByCategory() {
  return state.transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((map, transaction) => {
      map[transaction.category] = (map[transaction.category] || 0) + transaction.amount;
      return map;
    }, {});
}

function getSavingsRate(totalIncome, savings) {
  if (!totalIncome) {
    return 0;
  }
  return Math.max(0, Math.round((savings / totalIncome) * 100));
}

function getBudgetMetrics(totalExpenses) {
  const budget = state.budget;
  const remaining = budget - totalExpenses;
  const usage = budget > 0 ? Math.round((totalExpenses / budget) * 100) : 0;
  return { budget, remaining, usage };
}

function getGoalMetrics() {
  const { name, target, saved } = state.savingsGoal;
  const remaining = Math.max(target - saved, 0);
  const progress = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0;
  return { name, target, saved, remaining, progress };
}

function getTopExpenseCategory(expenseMap) {
  const entries = Object.entries(expenseMap);
  if (!entries.length) {
    return "None";
  }
  return entries.sort((a, b) => b[1] - a[1])[0][0];
}

function getFinancialHealth(totalIncome, totalExpenses, savingsRate, budgetUsage) {
  let score = 100;

  if (totalExpenses > totalIncome) {
    score -= 25;
  }
  if (budgetUsage > 100) {
    score -= 25;
  } else if (budgetUsage > 80) {
    score -= 15;
  }
  if (savingsRate < 20 && totalIncome > 0) {
    score -= 15;
  }
  if (state.transactions.length === 0) {
    score = 100;
  }

  score = Math.max(0, Math.min(100, score));

  let title = "Excellent financial health";
  let message = "Your spending pattern looks balanced and disciplined.";
  let gradient = "linear-gradient(135deg, #0f172a, #2563eb)";

  if (score < 50) {
    title = "High risk spending pattern";
    message = "You may need an immediate reset on spending, savings, or budget discipline.";
    gradient = "linear-gradient(135deg, #ef4444, #f97316)";
  } else if (score < 70) {
    title = "Needs improvement";
    message = "There is progress to make. Tightening recurring expenses will improve resilience.";
    gradient = "linear-gradient(135deg, #f59e0b, #fb7185)";
  } else if (score < 90) {
    title = "Good financial control";
    message = "You are on a healthy track. A little more consistency can push you into excellent range.";
    gradient = "linear-gradient(135deg, #10b981, #2563eb)";
  }

  return { score, title, message, gradient };
}

function animateValue(element, value, formatter = formatCurrency) {
  const currentValue = Number(element.dataset.value || 0);
  const targetValue = Number(value);
  const duration = 450;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const displayValue = currentValue + (targetValue - currentValue) * progress;
    element.textContent = formatter(displayValue);
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      element.dataset.value = String(targetValue);
      element.textContent = formatter(targetValue);
    }
  }

  requestAnimationFrame(frame);
}

function updateSummary() {
  const { totalIncome, totalExpenses, balance, savings } = calculateTotals();
  const savingsRate = getSavingsRate(totalIncome, savings);
  const budgetMetrics = getBudgetMetrics(totalExpenses);
  const health = getFinancialHealth(totalIncome, totalExpenses, savingsRate, budgetMetrics.usage);

  animateValue(els.totalBalance, balance);
  animateValue(els.totalIncome, totalIncome);
  animateValue(els.totalExpenses, totalExpenses);
  animateValue(els.totalSavings, savings);
  animateValue(els.monthlyBudgetCard, state.budget);
  animateValue(els.heroBalance, balance);

  els.heroSavingsRate.textContent = `${savingsRate}%`;
  els.heroHealthScore.textContent = String(health.score);
}

function renderTransactions() {
  const query = els.searchInput.value.trim().toLowerCase();
  const filterType = els.filterType.value;
  const filterCategory = els.filterCategory.value;
  const sortBy = els.sortTransactions.value;

  let filtered = state.transactions.filter((transaction) => {
    const matchesQuery =
      transaction.title.toLowerCase().includes(query) ||
      transaction.notes.toLowerCase().includes(query);
    const matchesType = filterType === "all" || transaction.type === filterType;
    const matchesCategory = filterCategory === "all" || transaction.category === filterCategory;
    return matchesQuery && matchesType && matchesCategory;
  });

  filtered = filtered.sort((a, b) => {
    if (sortBy === "oldest") {
      return new Date(a.date) - new Date(b.date);
    }
    if (sortBy === "highest") {
      return b.amount - a.amount;
    }
    if (sortBy === "lowest") {
      return a.amount - b.amount;
    }
    return new Date(b.date) - new Date(a.date);
  });

  if (!filtered.length) {
    els.transactionsList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__emoji">📭</div>
        <h3>No transactions found</h3>
        <p>Add your first transaction or change the filters to see activity here.</p>
      </div>
    `;
    return;
  }

  els.transactionsList.innerHTML = filtered
    .map((transaction) => {
      const { icon } = getCategoryMeta(transaction.category);
      return `
        <article class="transaction-card">
          <div class="transaction-card__icon">${icon}</div>
          <div>
            <h3>${escapeHTML(transaction.title)}</h3>
            <div class="transaction-card__meta">
              <span class="transaction-tag">${escapeHTML(transaction.category)}</span>
              <span class="transaction-tag">${transaction.type === "income" ? "Income" : "Expense"}</span>
              <span class="transaction-tag">${formatDate(transaction.date)}</span>
            </div>
            <p>${transaction.notes ? escapeHTML(transaction.notes) : "No notes added for this transaction."}</p>
            <button class="delete-btn" data-id="${escapeHTML(transaction.id)}" type="button">Delete</button>
          </div>
          <div class="transaction-amount ${transaction.type}">
            ${transaction.type === "income" ? "+" : "-"}${formatCurrency(transaction.amount)}
          </div>
        </article>
      `;
    })
    .join("");
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function updateBudgetUI() {
  const { totalExpenses } = calculateTotals();
  const { budget, remaining, usage } = getBudgetMetrics(totalExpenses);
  let message = "Set a monthly budget to start tracking your spending rhythm.";
  let color = "var(--blue)";

  if (budget > 0) {
    if (usage < 50) {
      message = "Excellent! Your spending is under control.";
      color = "var(--green)";
    } else if (usage < 80) {
      message = "Careful! You are using more than half of your budget.";
      color = "var(--orange)";
    } else if (usage <= 100) {
      message = "Warning! You are close to exceeding your budget.";
      color = "var(--red)";
    } else {
      message = "Budget exceeded! Reduce unnecessary spending.";
      color = "var(--red)";
    }
  }

  animateValue(els.budgetValue, budget);
  animateValue(els.spentValue, totalExpenses);
  animateValue(els.remainingBudget, remaining);
  els.budgetUsage.textContent = `${Math.max(0, usage)}%`;
  els.budgetStatus.textContent = message;
  els.budgetStatus.style.color = color;
  els.budgetProgress.style.width = `${Math.min(Math.max(usage, 0), 100)}%`;
  els.budgetProgress.style.background = color === "var(--red)"
    ? "linear-gradient(135deg, #ef4444, #f97316)"
    : color === "var(--orange)"
      ? "linear-gradient(135deg, #f59e0b, #fb7185)"
      : color === "var(--green)"
        ? "linear-gradient(135deg, #10b981, #34d399)"
        : "linear-gradient(135deg, #2563eb, #8b5cf6)";

  setRingProgress(els.budgetRing, els.budgetRingLabel, usage);
  els.budgetRingMessage.textContent = budget > 0
    ? `${formatCurrency(totalExpenses)} spent from ${formatCurrency(budget)} budget.`
    : "Save a budget target to visualize your usage.";
}

function updateSavingsGoalUI() {
  const { name, target, saved, remaining, progress } = getGoalMetrics();

  let message = "Create a savings goal and build momentum one deposit at a time.";
  if (progress >= 100) {
    message = "Goal achieved! Amazing work.";
  } else if (progress >= 75) {
    message = "Almost there, stay consistent.";
  } else if (progress >= 50) {
    message = "Halfway there!";
  } else if (progress >= 25) {
    message = "Great start! Keep saving.";
  }

  els.goalTitle.textContent = name || "No goal yet";
  animateValue(els.goalTargetValue, target);
  animateValue(els.goalSavedValue, saved);
  animateValue(els.goalRemaining, remaining);
  els.goalProgressText.textContent = `${progress}%`;
  els.goalStatus.textContent = message;

  setRingProgress(els.goalRing, els.goalRingLabel, progress);
  setRingProgress(els.goalChartRing, els.goalChartLabel, progress);
  els.goalChartMessage.textContent = target > 0
    ? `${formatCurrency(saved)} saved toward ${name || "your goal"}.`
    : "Add a savings goal to unlock progress tracking.";
}

function setRingProgress(element, label, progress) {
  const clamped = Math.min(Math.max(progress, 0), 100);
  element.style.setProperty("--progress", clamped);
  label.textContent = `${clamped}%`;
}

function renderInsights() {
  const { totalIncome, totalExpenses, savings } = calculateTotals();
  const expenseMap = getExpenseByCategory();
  const topCategory = getTopExpenseCategory(expenseMap);
  const savingsRate = getSavingsRate(totalIncome, savings);
  const insights = [];

  if (!state.transactions.length) {
    insights.push("Add your first transaction to unlock smart insights.");
  } else {
    if (totalExpenses > totalIncome) {
      insights.push("Your expenses are higher than your income. Try reducing non-essential spending.");
    }
    if (savingsRate < 20 && totalIncome > 0) {
      insights.push("Try saving at least 20% of your monthly income.");
    }
    if (topCategory === "Food") {
      insights.push("Food is your highest expense category. Meal planning can help reduce costs.");
    }
    if ((expenseMap.Shopping || 0) > totalIncome * 0.25 && totalIncome > 0) {
      insights.push("Shopping expenses are increasing. Set a weekly spending limit.");
    }
    if ((expenseMap.Entertainment || 0) > totalIncome * 0.2 && totalIncome > 0) {
      insights.push("Entertainment spending is high. Try free activities or monthly limits.");
    }
    if (totalIncome > totalExpenses) {
      insights.push("Great job! You have positive cash flow this month.");
    }
    if (state.budget && totalExpenses > state.budget) {
      insights.push("You have crossed your budget. Review recurring expenses and trim fast-moving categories.");
    }
    if (!insights.length) {
      insights.push("Your finances look stable. Keep tracking consistently to maintain momentum.");
    }
  }

  els.insightsGrid.innerHTML = insights
    .map((text, index) => {
      const style = insightStyles[index % insightStyles.length];
      return `
        <article class="insight-card reveal visible">
          <div class="insight-card__icon" style="background:${style.gradient}">${style.icon}</div>
          <h3>Insight ${index + 1}</h3>
          <p>${text}</p>
        </article>
      `;
    })
    .join("");
}

function renderCategoryChart() {
  const expenseMap = getExpenseByCategory();
  const entries = Object.entries(expenseMap).sort((a, b) => b[1] - a[1]);
  const totalExpenses = Object.values(expenseMap).reduce((sum, value) => sum + value, 0);

  if (!entries.length) {
    els.categoryChart.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__emoji">📊</div>
        <p>Add expense transactions to see category-wise spending.</p>
      </div>
    `;
    return;
  }

  const fills = [
    "linear-gradient(135deg, #2563eb, #06b6d4)",
    "linear-gradient(135deg, #8b5cf6, #ec4899)",
    "linear-gradient(135deg, #10b981, #34d399)",
    "linear-gradient(135deg, #f59e0b, #f97316)",
  ];

  els.categoryChart.innerHTML = entries
    .map(([category, amount], index) => {
      const percentage = totalExpenses ? Math.round((amount / totalExpenses) * 100) : 0;
      const { icon } = getCategoryMeta(category);
      return `
        <div class="chart-row">
          <div class="chart-row__top">
            <strong>${icon} ${escapeHTML(category)}</strong>
            <span>${formatCurrency(amount)} • ${percentage}%</span>
          </div>
          <div class="chart-row__bar">
            <div class="chart-row__fill" style="width:${percentage}%; background:${fills[index % fills.length]}"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function updateComparisonChart() {
  const { totalIncome, totalExpenses } = calculateTotals();
  const max = Math.max(totalIncome, totalExpenses, 1);
  const incomeHeight = Math.max(12, Math.round((totalIncome / max) * 180));
  const expenseHeight = Math.max(12, Math.round((totalExpenses / max) * 180));

  els.incomeBar.style.height = `${totalIncome ? incomeHeight : 0}px`;
  els.expenseBar.style.height = `${totalExpenses ? expenseHeight : 0}px`;
  els.incomeBarValue.textContent = formatCurrency(totalIncome);
  els.expenseBarValue.textContent = formatCurrency(totalExpenses);
}

function updateReport() {
  const { totalIncome, totalExpenses, balance, savings } = calculateTotals();
  const expenseMap = getExpenseByCategory();
  const topCategory = getTopExpenseCategory(expenseMap);
  const savingsRate = getSavingsRate(totalIncome, savings);
  const budgetMetrics = getBudgetMetrics(totalExpenses);
  const health = getFinancialHealth(totalIncome, totalExpenses, savingsRate, budgetMetrics.usage);

  animateValue(els.reportIncome, totalIncome);
  animateValue(els.reportExpenses, totalExpenses);
  animateValue(els.reportBalance, balance);
  els.reportTopCategory.textContent = topCategory;
  els.reportSavingsPercent.textContent = `${savingsRate}%`;
  els.reportBudgetStatus.textContent = state.budget
    ? budgetMetrics.usage > 100
      ? "Budget exceeded"
      : `${budgetMetrics.usage}% used`
    : "No budget set";
  els.reportCount.textContent = String(state.transactions.length);
  els.reportHealthScore.textContent = `${health.score} / 100`;
  els.healthBanner.innerHTML = `<strong>${health.title}</strong><p>${health.message}</p>`;
  els.healthBanner.style.background = health.gradient;
}

function refreshUI() {
  updateSummary();
  renderTransactions();
  updateBudgetUI();
  updateSavingsGoalUI();
  renderInsights();
  renderCategoryChart();
  updateComparisonChart();
  updateReport();
  saveState();
}

function addTransaction(event) {
  event.preventDefault();
  const title = els.title.value.trim();
  const amount = Number(els.amount.value);
  const type = els.type.value;
  const category = els.category.value;
  const date = els.date.value;
  const notes = els.notes.value.trim();

  if (!title || !amount || amount <= 0 || !type || !category || !date) {
    els.formMessage.textContent = "Please complete every required field with a valid amount.";
    els.formMessage.style.color = "var(--red)";
    showToast("Please fill out all required transaction fields.", "error");
    return;
  }

  const transaction = {
    id: crypto.randomUUID(),
    title,
    amount,
    type,
    category,
    date,
    notes,
  };

  state.transactions.unshift(transaction);
  els.transactionForm.reset();
  setDefaultDate();
  els.formMessage.textContent = "Transaction added successfully.";
  els.formMessage.style.color = "var(--green)";
  showToast("Transaction added successfully.", "success");
  refreshUI();
}

function handleTransactionDelete(event) {
  const deleteButton = event.target.closest(".delete-btn");
  if (!deleteButton) {
    return;
  }

  const confirmed = window.confirm("Are you sure you want to delete this transaction?");
  if (!confirmed) {
    return;
  }

  const { id } = deleteButton.dataset;
  state.transactions = state.transactions.filter((transaction) => transaction.id !== id);
  showToast("Transaction deleted.", "info");
  refreshUI();
}

function saveBudget(event) {
  event.preventDefault();
  const amount = Number(els.budgetAmount.value);
  if (!amount || amount <= 0) {
    showToast("Enter a valid monthly budget amount.", "error");
    return;
  }
  state.budget = amount;
  els.budgetAmount.value = "";
  showToast("Monthly budget saved.", "success");
  refreshUI();
}

function saveSavingsGoal(event) {
  event.preventDefault();
  const name = els.goalName.value.trim();
  const target = Number(els.goalTarget.value);
  const saved = Number(els.goalSaved.value);

  if (!name || !target || target <= 0 || saved < 0) {
    showToast("Complete all savings goal fields with valid values.", "error");
    return;
  }

  state.savingsGoal = { name, target, saved: Math.min(saved, target) };
  els.savingsForm.reset();
  showToast("Savings goal saved.", "success");
  refreshUI();
}

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function exportReport() {
  const { totalIncome, totalExpenses, balance, savings } = calculateTotals();
  const budgetMetrics = getBudgetMetrics(totalExpenses);
  const goal = getGoalMetrics();
  const health = getFinancialHealth(
    totalIncome,
    totalExpenses,
    getSavingsRate(totalIncome, savings),
    budgetMetrics.usage
  );

  const lines = [
    "SmartSpend AI - Finance Report",
    `Date generated: ${new Date().toLocaleString("en-IN")}`,
    `Total Income: ${formatCurrency(totalIncome)}`,
    `Total Expenses: ${formatCurrency(totalExpenses)}`,
    `Balance: ${formatCurrency(balance)}`,
    `Budget: ${formatCurrency(state.budget)}`,
    `Budget Used: ${budgetMetrics.usage}%`,
    `Savings Goal: ${goal.name || "None"} | Target ${formatCurrency(goal.target)} | Saved ${formatCurrency(goal.saved)}`,
    `Financial Health Score: ${health.score}/100`,
    "",
    "Transactions",
    "Title,Amount,Type,Category,Date,Notes",
    ...state.transactions.map((transaction) =>
      [
        sanitizeCSV(transaction.title),
        transaction.amount,
        transaction.type,
        sanitizeCSV(transaction.category),
        transaction.date,
        sanitizeCSV(transaction.notes),
      ].join(",")
    ),
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `smartspend-report-${new Date().toISOString().slice(0, 10)}.txt`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("Finance report downloaded.", "success");
}

function sanitizeCSV(value) {
  return `"${String(value || "").replace(/"/g, '""')}"`;
}

function resetAllData() {
  const confirmed = window.confirm("Reset all SmartSpend AI data? This cannot be undone.");
  if (!confirmed) {
    return;
  }

  state.transactions = [];
  state.budget = 0;
  state.savingsGoal = { name: "", target: 0, saved: 0 };
  state.darkMode = false;
  localStorage.removeItem(STORAGE_KEYS.transactions);
  localStorage.removeItem(STORAGE_KEYS.budget);
  localStorage.removeItem(STORAGE_KEYS.savingsGoal);
  localStorage.removeItem(STORAGE_KEYS.darkMode);
  els.transactionForm.reset();
  els.budgetForm.reset();
  els.savingsForm.reset();
  setDefaultDate();
  applyTheme();
  showToast("All finance data has been reset.", "info");
  refreshUI();
}

function applyTheme() {
  document.body.classList.toggle("dark-mode", state.darkMode);
  els.themeToggleIcon.textContent = state.darkMode ? "☀️" : "🌙";
  els.themeToggleText.textContent = state.darkMode ? "Light Mode" : "Dark Mode";
}

function toggleTheme() {
  state.darkMode = !state.darkMode;
  applyTheme();
  saveState();
}

function toggleMobileNav() {
  const isOpen = els.siteNav.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  els.navToggle.setAttribute("aria-expanded", String(isOpen));
}

function setupNavLinks() {
  els.navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      els.siteNav.classList.remove("open");
      document.body.classList.remove("menu-open");
      els.navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  const scrollPosition = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav__link[href="#${id}"]`);
    if (!link) {
      return;
    }
    if (scrollPosition >= top && scrollPosition < bottom) {
      document.querySelectorAll(".nav__link").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    }
  });
}

function setupScrollEffects() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((item) => observer.observe(item));
}

function handleScroll() {
  els.backToTop.classList.toggle("visible", window.scrollY > 500);
  updateActiveNav();
}

function openModal() {
  els.tipsModal.classList.add("open");
  els.tipsModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  els.tipsModal.classList.remove("open");
  els.tipsModal.setAttribute("aria-hidden", "true");
}

function hideLoader() {
  setTimeout(() => {
    els.loader.classList.add("hidden");
  }, 900);
}

function attachEvents() {
  els.transactionForm.addEventListener("submit", addTransaction);
  els.transactionsList.addEventListener("click", handleTransactionDelete);
  els.budgetForm.addEventListener("submit", saveBudget);
  els.savingsForm.addEventListener("submit", saveSavingsGoal);
  els.themeToggle.addEventListener("click", toggleTheme);
  els.navToggle.addEventListener("click", toggleMobileNav);
  els.searchInput.addEventListener("input", renderTransactions);
  els.filterType.addEventListener("change", renderTransactions);
  els.filterCategory.addEventListener("change", renderTransactions);
  els.sortTransactions.addEventListener("change", renderTransactions);
  els.downloadReport.addEventListener("click", exportReport);
  els.resetData.addEventListener("click", resetAllData);
  els.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  els.openQuickTips.addEventListener("click", openModal);
  els.closeModal.addEventListener("click", closeModal);
  els.tipsModal.addEventListener("click", (event) => {
    if (event.target === els.tipsModal) {
      closeModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
  window.addEventListener("scroll", handleScroll);
}

function init() {
  populateCategoryDropdowns();
  setDefaultDate();
  applyTheme();
  setupNavLinks();
  setupScrollEffects();
  attachEvents();
  refreshUI();
  hideLoader();
}

init();
