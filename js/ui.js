$(document).ready(function () {

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) window.location.href = "index.html";

  $("#userName").text(user.name);
  $("#balanceDisplay").text("$" + balance.toLocaleString());

  $("#logoutBtn").on("click", function () {
    localStorage.clear();
    window.location.href = "index.html";
  });

  $("#depositForm").on("submit", function (e) {
    e.preventDefault();
    const amount = parseInt($("#depositAmount").val());

    if (amount > 0) {
      balance += amount;
      addTransaction("Depósito", amount);
      saveData();
      window.location.href = "menu.html";
    }
  });

  $("#withdrawForm").on("submit", function (e) {
    e.preventDefault();
    const amount = parseInt($("#withdrawAmount").val());

    if (amount > 0 && amount <= balance) {
      balance -= amount;
      addTransaction("Retiro", amount);
      saveData();
      window.location.href = "menu.html";
    }
  });

  if ($("#historyTable").length) {
    transactions.forEach(t => {
      $("#historyTable").append(`
        <tr>
          <td>${t.date}</td>
          <td>${t.type}</td>
          <td>$${t.amount.toLocaleString()}</td>
        </tr>
      `);
    });
  }

});