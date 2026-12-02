
// =====================================
// ELEVATE - PRICING CARD INTERACTIONS
// =====================================

const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const billingNotes = document.querySelectorAll(".billing-note");

const toast = document.getElementById("toast");
const planButtons = document.querySelectorAll(".plan-cta");

// Billing period
let currentPeriod = "monthly";

// Switch billing period
function setPeriod(period) {

  currentPeriod = period;

  // Update prices
  prices.forEach((price) => {
    const newPrice = price.dataset[period];

    price.textContent = Number(newPrice).toLocaleString("en-IN");
  });

  // Update price labels
  units.forEach((unit) => {
    unit.textContent =
      period === "monthly" ? "per month" : "per year";
  });

  // Update billing notes
  billingNotes.forEach((note) => {
    note.textContent =
      period === "monthly" ? "Billed monthly" : "Billed annually";
  });

  // Update active button
  monthlyBtn.classList.toggle("active", period === "monthly");
  yearlyBtn.classList.toggle("active", period === "yearly");

  // Accessibility
  monthlyBtn.setAttribute(
    "aria-pressed",
    String(period === "monthly")
  );

  yearlyBtn.setAttribute(
    "aria-pressed",
    String(period === "yearly")
  );
}

// Monthly button
monthlyBtn.addEventListener("click", () => {
  setPeriod("monthly");
});

// Yearly button
yearlyBtn.addEventListener("click", () => {
  setPeriod("yearly");
});

// Toast notification
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Plan selection buttons
planButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const plan = button.dataset.plan;

    const priceElement = button
      .closest(".plan-card")
      .querySelector(".price");

    const price = Number(priceElement.dataset[currentPeriod])
      .toLocaleString("en-IN");

    const period =
      currentPeriod === "monthly" ? "month" : "year";

    showToast(
      `${plan} plan selected — ₹${price} per ${period}.`
    );

  });

});

// Initialize default billing period
setPeriod("monthly");

console.log("Elevate Pricing Page Loaded Successfully!");
