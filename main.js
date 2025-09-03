const currencyFirst = document.getElementById("currency-first");
const worthFirst = document.getElementById("worth-first");  //input bar 1
const currencySecond = document.getElementById("currency-second");
const worthSecond = document.getElementById("worth-second"); //input bar 2
const exchangeRate = document.getElementById("exchange-rate");

// Force default selected values to avoid browser cache overriding HTML <option selected>
currencyFirst.value = "USD";
currencySecond.value = "INR";

// Call updateRate() when page loads
updateRate();

function updateRate() {
    // console.log("changed");
    
    // Fetch latest exchange rates for the selected "from" currency
    fetch(`https://v6.exchangerate-api.com/v6/f134998b479e0785abe489b0/latest/${currencyFirst.value}`)
    .then((response) => response.json())
    .then((data) => {
        // console.log(data);
        
        // Get conversion rate for the selected "to" currency
        const rate = data.conversion_rates[currencySecond.value];

        // Update the text in the exchangeRate paragraph
        // Shows: "<amount> USD = <converted amount> INR"
        exchangeRate.innerText = `${worthFirst.value} ${currencyFirst.value} = ${(worthFirst.value * rate).toFixed(2)} ${currencySecond.value}`;

        // Update the value in the second input box
        worthSecond.value = (worthFirst.value * rate).toFixed(2);
    });
}

// Event listeners to update conversion whenever selection or amount changes
currencyFirst.addEventListener("change", updateRate);
currencySecond.addEventListener("change", updateRate);
worthFirst.addEventListener("input", updateRate);
