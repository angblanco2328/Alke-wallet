let balance = parseInt(localStorage.getItem("balance")) || 100000;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
  localStorage.setItem("balance", balance);
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction(type, amount) {
  const t = {
    date: new Date().toLocaleString(),
    type,
    amount
  };

  transactions.unshift(t);
  saveData();
}