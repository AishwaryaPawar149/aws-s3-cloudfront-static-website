let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const categories = {};
transactions
  .filter(t => t.type === "expense")
  .forEach(t => {
    categories[t.category] = (categories[t.category] || 0) + t.amount;
  });

const ctx = document.getElementById("expenseChart").getContext("2d");

new Chart(ctx, {
  type: "pie",
  data: {
    labels: Object.keys(categories),
    datasets: [{
      label: "Expenses",
      data: Object.values(categories),
      backgroundColor: ["#ff6384","#36a2eb","#ffcd56","#4caf50","#9c27b0"]
    }]
  }
});
