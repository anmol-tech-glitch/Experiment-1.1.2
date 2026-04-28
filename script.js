let balance = 0;

function updateBalance() {
  document.getElementById("balance").innerText = "₹" + balance;
}

function showMessage(msg, color) {
  let message = document.getElementById("message");
  message.innerText = msg;
  message.style.color = color;
}

function deposit() {
  let amount = parseFloat(document.getElementById("amount").value);

  if (isNaN(amount) || amount <= 0) {
    showMessage("Enter valid amount", "red");
    return;
  }

  balance += amount;
  updateBalance();
  showMessage("Deposit successful", "green");
}

function withdraw() {
  let amount = parseFloat(document.getElementById("amount").value);

  if (isNaN(amount) || amount <= 0) {
    showMessage("Enter valid amount", "red");
    return;
  }

  if (amount > balance) {
    showMessage("Insufficient balance", "red");
    return;
  }

  balance -= amount;
  updateBalance();
  showMessage("Withdrawal successful", "green");
}