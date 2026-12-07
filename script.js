const equipment = [
  { name: "Peti", icon: "PT" },
  { name: "Lagga", icon: "LG" },
  { name: "Gatar", icon: "GT" },
  { name: "Durmut", icon: "DR" },
  { name: "Farri", icon: "FR" },
  { name: "Farma", icon: "FM" },
  { name: "Chali", icon: "CH" },
  { name: "Sandali", icon: "SD" },
  { name: "Sidi", icon: "SI" },
  { name: "Generator", icon: "GN" }
];

const defaults = [
  [2, 10, 800],
  [1, 10, 600],
  [3, 10, 450],
  [1, 10, 1200],
  [4, 10, 300],
  [2, 10, 500],
  [6, 10, 250],
  [3, 10, 350],
  [5, 10, 220],
  [1, 10, 1800]
];

const translations = {
  en: {
    navEstimate: "Estimate",
    navEquipment: "Equipment",
    navSummary: "Summary",
    languageLabel: "Language",
    notifications: "Notifications",
    home: "GangwarTal home",
    newEstimate: "NEW ESTIMATE",
    calculator: "Rental Calculator",
    reset: "Reset",
    equipment: "Equipment",
    equipmentHelp: "Add quantity, rental days and daily price.",
    item: "Item",
    quantity: "Quantity",
    rentalDays: "Rental Days",
    price: "Price",
    estimate: "ESTIMATE",
    costSummary: "Cost summary",
    draft: "Draft",
    grandTotal: "Grand total",
    individualCosts: "Individual costs",
    saveEstimate: "Save estimate",
    saved: "Estimate saved",
    items: "items",
    days: "days",
    perDay: "day",
    quantityLabel: "quantity",
    rentalDaysLabel: "rental days",
    priceLabel: "daily price"
  },
  hi: {
    navEstimate: "अनुमान",
    navEquipment: "सामान",
    navSummary: "सारांश",
    languageLabel: "भाषा",
    notifications: "सूचनाएं",
    home: "GangwarTal मुख्य पृष्ठ",
    newEstimate: "नया अनुमान",
    calculator: "किराया कैलकुलेटर",
    reset: "रीसेट",
    equipment: "सामान",
    equipmentHelp: "मात्रा, किराये के दिन और रोज़ का किराया दर्ज करें।",
    item: "सामान",
    quantity: "मात्रा",
    rentalDays: "किराये के दिन",
    price: "कीमत",
    estimate: "अनुमान",
    costSummary: "खर्च का सारांश",
    draft: "मसौदा",
    grandTotal: "कुल खर्च",
    individualCosts: "हर सामान का खर्च",
    saveEstimate: "अनुमान सेव करें",
    saved: "अनुमान सेव हो गया",
    items: "सामान",
    days: "दिन",
    perDay: "दिन",
    quantityLabel: "मात्रा",
    rentalDaysLabel: "किराये के दिन",
    priceLabel: "रोज़ का किराया"
  }
};

const rows = document.getElementById("equipmentRows");
const summaryList = document.getElementById("summaryList");
const grandTotal = document.getElementById("grandTotal");
const languageSelect = document.getElementById("languageSelect");
let currentLanguage = languageSelect.value;

equipment.forEach((item, index) => {
  const row = document.createElement("div");
  row.className = "equipment-row";
  row.innerHTML = `
    <div class="item-name">
      <span class="item-icon">${item.icon}</span>
      <span>${item.name}</span>
    </div>
    <input class="number-field" type="number" min="0" value="${defaults[index][0]}" data-index="${index}" data-field="quantity">
    <input class="number-field" type="number" min="0" value="${defaults[index][1]}" data-index="${index}" data-field="days">
    <input class="number-field" type="number" min="0" value="${defaults[index][2]}" data-index="${index}" data-field="price">
  `;
  rows.appendChild(row);
});

function formatCurrency(amount) {
  const locale = currentLanguage === "hi" ? "hi-IN" : "en-IN";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

function getValue(index, field) {
  const input = document.querySelector(`[data-index="${index}"][data-field="${field}"]`);
  return Math.max(0, Number(input.value) || 0);
}

function updateInputLabels() {
  const text = translations[currentLanguage];
  document.querySelectorAll(".number-field").forEach((input) => {
    const item = equipment[Number(input.dataset.index)];
    const label = {
      quantity: text.quantityLabel,
      days: text.rentalDaysLabel,
      price: text.priceLabel
    }[input.dataset.field];
    input.setAttribute("aria-label", `${item.name} ${label}`);
  });
}

function calculate() {
  const text = translations[currentLanguage];
  let total = 0;
  summaryList.innerHTML = "";

  equipment.forEach((item, index) => {
    const quantity = getValue(index, "quantity");
    const days = getValue(index, "days");
    const price = getValue(index, "price");
    const amount = quantity * days * price;
    total += amount;

    const summaryRow = document.createElement("div");
    summaryRow.className = "summary-row";

    const itemInfo = document.createElement("div");
    itemInfo.className = "summary-item-info";

    const itemName = document.createElement("span");
    itemName.className = "summary-item-name";
    itemName.textContent = item.name;

    const itemDetails = document.createElement("span");
    itemDetails.className = "summary-item-details";
    itemDetails.textContent = `${quantity} × ${days} ${text.days} × ${formatCurrency(price)}/${text.perDay}`;

    const itemCost = document.createElement("strong");
    itemCost.textContent = formatCurrency(amount);

    itemInfo.append(itemName, itemDetails);
    summaryRow.append(itemInfo, itemCost);
    summaryList.appendChild(summaryRow);
  });

  grandTotal.textContent = formatCurrency(total);
}

function setLanguage(language) {
  currentLanguage = language;
  const text = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text[element.dataset.i18n];
  });
  document.getElementById("languageSelect").setAttribute("aria-label", text.languageLabel);
  document.querySelector(".icon-button").setAttribute("aria-label", text.notifications);
  document.querySelector(".brand").setAttribute("aria-label", text.home);
  document.getElementById("itemWord").textContent = text.items;
  updateInputLabels();
  calculate();
}

document.querySelectorAll(".number-field").forEach((input) => {
  input.addEventListener("input", calculate);
});

document.getElementById("resetButton").addEventListener("click", () => {
  equipment.forEach((item, index) => {
    ["quantity", "days", "price"].forEach((field, fieldIndex) => {
      document.querySelector(`[data-index="${index}"][data-field="${field}"]`).value = defaults[index][fieldIndex];
    });
  });
  calculate();
});

document.getElementById("saveButton").addEventListener("click", () => {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

languageSelect.addEventListener("change", (event) => {
  setLanguage(event.target.value);
});

setLanguage(currentLanguage);
