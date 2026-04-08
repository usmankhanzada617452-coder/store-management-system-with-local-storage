let totalExpense = 0;
let totalIncome = 0;
let totalProfit = 0;
let items = [];

const getExpense = localStorage.getItem("totalExpense");
const getIncome = localStorage.getItem("totalIncome");
const getProfit = localStorage.getItem("totalProfit");
const getItems = localStorage.getItem("items");

if (getExpense) totalExpense = JSON.parse(getExpense);
if (getIncome) totalIncome = JSON.parse(getIncome);
if (getProfit) totalProfit = JSON.parse(getProfit);
if (getItems) items = JSON.parse(getItems);

showData();

function addData() {
  const detail = document.getElementById("Item-detail").value;
  const amount = Number(document.getElementById("Item-amount").value);
  if (!detail || !amount) return;
  let itemObj = {};

  if (amount < 0) {
    let format = -(amount);
    itemObj = {
      itemDetail: detail,
      ItemAmount: format,
      type: "Loss",
    };
    totalExpense += format;
  } else {
    itemObj = {
      itemDetail: detail,
      ItemAmount: amount,
      type: "Profit",
    };
    totalIncome += amount;
  }

  totalProfit = totalIncome - totalExpense;
  items.unshift(itemObj);

  localStorage.setItem("totalExpense", JSON.stringify(totalExpense));
  localStorage.setItem("totalIncome", JSON.stringify(totalIncome));
  localStorage.setItem("totalProfit", JSON.stringify(totalProfit));
  localStorage.setItem("items", JSON.stringify(items));

  showData();
  document.getElementById("Item-detail").value = "";
  document.getElementById("Item-amount").value = "";
}

function showData() {
  document.getElementById("total-expen").innerHTML = totalExpense;
  document.getElementById("total-income").innerHTML = totalIncome;
  document.getElementById("total-pro").innerHTML = totalProfit;

  let listHTML = "";
  for (let i = 0; i < items.length; i++) {
    let color;
    if(items[i].type == "Profit"){
      color = "green";
    }
    else{
      color = "red";
    }
    listHTML += `
      <div>
        <h4>${items[i].itemDetail}</h4>
        <p style="color:${color}">${items[i].ItemAmount}</p>
      </div>
    `;
  }
  document.getElementById("list").innerHTML = listHTML;
}
