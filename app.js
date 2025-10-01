const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateValues() {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  balanceEl.textContent = balance;
}

function renderTransactions() {
  listEl.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.classList.add(t.type === "income" ? "income" : "expense");
    li.innerHTML = `
      ${t.text} (${t.category}) 
      <span>${t.type === "income" ? "+" : "-"}${t.amount}₹</span>
      <button onclick="deleteTransaction(${index})">❌</button>
    `;
    listEl.appendChild(li);
  });
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
  updateValues();
}

addBtn.addEventListener("click", () => {
  const text = document.getElementById("text").value;
  const amount = +document.getElementById("amount").value;
  const type = document.getElementById("type").value;
  const category = document.getElementById("category").value;

  if (text.trim() === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter valid data!");
    return;
  }

  const transaction = { text, amount, type, category };
  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  document.getElementById("text").value = "";
  document.getElementById("amount").value = "";

  renderTransactions();
  updateValues();
});

// Initialize
renderTransactions();
updateValues();
