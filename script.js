const apiURL = "https://api.exchangerate-api.com/v4/latest/";

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const currencies = ["USD","INR","EUR","GBP","JPY","AUD","CAD","CNY"];

// Populate dropdowns
currencies.forEach(currency => {
  fromCurrency.add(new Option(currency, currency));
  toCurrency.add(new Option(currency, currency));
});

// Default values
fromCurrency.value = "USD";
toCurrency.value = "INR";

// Convert Function
async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    document.getElementById("result").innerText = "Enter valid amount";
    return;
  }

  try {
    const response = await fetch(apiURL + from);
    const data = await response.json();

    const rate = data.rates[to];
    const result = (amount * rate).toFixed(2);

    document.getElementById("result").innerText =
      `${amount} ${from} = ${result} ${to}`;
  } catch (error) {
    document.getElementById("result").innerText = "Error fetching data";
  }
}

// Swap Function
function swapCurrencies() {
  let temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
}

// Event Listeners
convertBtn.addEventListener("click", convertCurrency);
swapBtn.addEventListener("click", swapCurrencies);
