const billingToggle = document.querySelector("#billing-toggle");

const monthlyLabel = document.querySelector("#monthly-label");
const yearlyLabel = document.querySelector("#yearly-label");

const priceAmounts = document.querySelectorAll(".amount");
const pricePeriods = document.querySelectorAll(".price-period");
const billingNotes = document.querySelectorAll(".billing-note");

function updatePricing() {
    const isYearly = billingToggle.checked;

    priceAmounts.forEach((price) => {
        price.textContent = isYearly
            ? price.dataset.yearly
            : price.dataset.monthly;
    });

    pricePeriods.forEach((period) => {
        period.textContent = isYearly ? "/ year" : "/ month";
    });

    billingNotes.forEach((note) => {
        note.textContent = isYearly
            ? "Billed annually"
            : "Billed monthly";
    });

    monthlyLabel.classList.toggle("active", !isYearly);
    yearlyLabel.classList.toggle("active", isYearly);
}

billingToggle.addEventListener("change", updatePricing);

updatePricing();