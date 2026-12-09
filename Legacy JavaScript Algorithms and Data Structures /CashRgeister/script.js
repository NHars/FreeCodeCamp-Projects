let price = 3.26;
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100],
];

const currencyUnits = [
  ["ONE HUNDRED", 100],
  ["TWENTY", 20],
  ["TEN", 10],
  ["FIVE", 5],
  ["ONE", 1],
  ["QUARTER", 0.25],
  ["DIME", 0.1],
  ["NICKEL", 0.05],
  ["PENNY", 0.01],
];

const getTotalCid = (cid) => 
  cid.reduce((total, [_, amount]) => total + amount, 0).toFixed(2);

const calculateChange = (changeDue, cid) => {
  const change = [];
  const cidCopy = [...cid];

  for (const [unit, unitValue] of currencyUnits) {
    let amountInDrawer = cidCopy.find(([name]) => name === unit)[1];
    let unitChange = 0;

    while (changeDue >= unitValue && amountInDrawer >= unitValue) {
      changeDue -= unitValue;
      amountInDrawer -= unitValue;
      unitChange += unitValue;

      changeDue = parseFloat(changeDue.toFixed(2)); 
    }

    if (unitChange > 0) {
      change.push([unit, unitChange]);
    }
  }

  return changeDue > 0
    ? { status: "INSUFFICIENT_FUNDS", change: [] }
    : { status: "OPEN", change };
};

const checkCashRegister = (price, cash, cid) => {
  const changeDue = cash - price;
  const totalCid = parseFloat(getTotalCid(cid));

  if (changeDue < 0) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  if (changeDue === 0) {
    document.getElementById("change-due").textContent =
      "No change due - customer paid with exact cash";
    return;
  }

  if (totalCid < changeDue) {
    document.getElementById("change-due").textContent =
      "Status: INSUFFICIENT_FUNDS";
    return;
  }

  if (totalCid === changeDue) {
    const change = cid
      .filter(([_, amount]) => amount > 0)
      .reverse();

    const changeString = change
      .map(([unit, amount]) => `${unit}: $${amount.toFixed(2)}`)
      .join(" ");

    document.getElementById("change-due").textContent = `Status: CLOSED ${changeString}`;
    return;
  }

  const { status, change } = calculateChange(changeDue, cid);

  if (status === "INSUFFICIENT_FUNDS") {
    document.getElementById("change-due").textContent =
      "Status: INSUFFICIENT_FUNDS";
  } else {
    const changeString = change
      .map(([unit, amount]) => `${unit}: $${amount.toFixed(2)}`)
      .join(" ");
    document.getElementById("change-due").textContent = `Status: OPEN ${changeString}`;
  }
};

document.getElementById("purchase-btn").addEventListener("click", () => {
  const cashInput = parseFloat(document.getElementById("cash").value);

  if (isNaN(cashInput) || cashInput <= 0) {
    alert("Please enter a valid cash amount.");
    return;
  }

  if (cashInput < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  checkCashRegister(price, cashInput, cid);
});
