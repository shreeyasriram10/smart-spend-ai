# SmartSpend AI

Personal finance tracker in plain HTML, CSS and JavaScript. Log income and expenses, set a budget and a savings goal, and get rule-based spending tips. All data stays in your browser.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

**Live demo:** https://smart-spend-ai-psi.vercel.app/

## Features

- Add income or expense transactions with title, amount (INR), category, date and notes
- Search, filter by type or category, and sort the transaction timeline. Delete asks for confirmation first
- Monthly budget tracker with usage percentage and warnings
- Savings goal with progress rings
- Category breakdown bars and an income vs expense comparison
- **Spending insights:** these are rule-based `if` checks (e.g. savings under 20%, food as the top category, over budget), not a machine-learning model, despite the "AI" in the name
- Financial health score out of 100, derived from the same rules
- Download a plain-text report that includes the transactions as CSV rows
- Dark mode. All state is persisted to `localStorage`

## Run it

There's no build step. Either open `index.html` in a browser, or serve the folder:

```bash
git clone https://github.com/shreeyasriram10/smart-spend-ai.git
cd smart-spend-ai
npx serve .        # or: python3 -m http.server 8000
```

## Files

```
index.html   # layout and sections (dashboard, transactions, budget, savings, insights, charts, report)
style.css    # theme, glassmorphism cards, dark mode
script.js    # state, localStorage persistence, rendering, insights, report export
```

## Next steps

- Monthly views and history, instead of one running total
- Real charts (e.g. Chart.js) and CSV import
- Optional sync to a backend so data survives a browser reset

## Author

Built by [Shreeya S](https://github.com/shreeyasriram10).

License: not yet specified.
