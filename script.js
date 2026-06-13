const EXCEL_DATA = {
  woodInputPerCycle: 9,
  woodTypes: {
    soft: { charcoalPerCycle: 1.3 },
    hardwood: { charcoalPerCycle: 1.55 },
    coniferous: { charcoalPerCycle: 1.3 },
    african: { charcoalPerCycle: 1.95 },
  },
  moistureLevels: {
    dry: { cycleHours: 24 },
    medium: { cycleHours: 32 },
    wet: { cycleHours: 38 },
  },
};

const translations = {
  ru: {
    locale: "ru-RU",
    documentTitle: "Калькулятор производства древесного угля",
    languageLabel: "Язык",
    title: "Калькулятор производства древесного угля",
    instruction: "Выберите тип и влажность древесины, затем укажите доступный объем в кубических метрах.",
    woodLabel: "Тип древесины",
    moistureLabel: "Влажность древесины",
    woodInputLabel: "Количество древесины",
    woodInputHint: "Можно вводить дробные значения, например 4,5",
    cubicUnit: "м³",
    timeLabel: "Необходимый срок производства",
    outputLabel: "Средний выход древесного угля",
    tonUnit: "т",
    disclaimer: "Все данные и результаты расчетов являются приблизительными.",
    invalidInput: "Введите количество древесины больше нуля, например 4,5.",
    woodOptions: {
      soft: "Мягкая лиственная (ольха, осина, тополь и т. д.)",
      hardwood: "Твердые породы (дуб, бук, граб и т. д.)",
      coniferous: "Хвойная (сосна, ель, пихта и т. д.)",
      african: "Африканская твердая (ироко, азобе, сапеле и т. д.)",
    },
    moistureOptions: {
      dry: "До 15%",
      medium: "До 35%",
      wet: "35–60%",
    },
    plurals: {
      day: { one: "день", few: "дня", many: "дней", other: "дня" },
      hour: { one: "час", few: "часа", many: "часов", other: "часа" },
    },
  },
  uk: {
    locale: "uk-UA",
    documentTitle: "Калькулятор виробництва деревного вугілля",
    languageLabel: "Мова",
    title: "Калькулятор виробництва деревного вугілля",
    instruction: "Оберіть тип і вологість деревини, потім вкажіть доступний об'єм у кубічних метрах.",
    woodLabel: "Тип деревини",
    moistureLabel: "Вологість деревини",
    woodInputLabel: "Кількість деревини",
    woodInputHint: "Можна вводити дробові значення, наприклад 4,5",
    cubicUnit: "м³",
    timeLabel: "Необхідний термін виробництва",
    outputLabel: "Середній вихід деревного вугілля",
    tonUnit: "т",
    disclaimer: "Усі дані та результати розрахунків є приблизними.",
    invalidInput: "Введіть кількість деревини більше нуля, наприклад 4,5.",
    woodOptions: {
      soft: "М'яка листяна (вільха, осика, тополя тощо)",
      hardwood: "Тверді породи (дуб, бук, граб тощо)",
      coniferous: "Хвойна (сосна, ялина, ялиця тощо)",
      african: "Африканська тверда (іроко, азобе, сапеле тощо)",
    },
    moistureOptions: {
      dry: "До 15%",
      medium: "До 35%",
      wet: "35–60%",
    },
    plurals: {
      day: { one: "день", few: "дні", many: "днів", other: "дня" },
      hour: { one: "година", few: "години", many: "годин", other: "години" },
    },
  },
  en: {
    locale: "en-US",
    documentTitle: "Charcoal production calculator",
    languageLabel: "Language",
    title: "Charcoal production calculator",
    instruction: "Select the wood type and moisture level, then enter the available volume in cubic metres.",
    woodLabel: "Wood type",
    moistureLabel: "Wood moisture",
    woodInputLabel: "Available wood volume",
    woodInputHint: "Decimals are supported, for example 4.5",
    cubicUnit: "m³",
    timeLabel: "Required production time",
    outputLabel: "Average charcoal output",
    tonUnit: "t",
    disclaimer: "All data and calculation results are approximate.",
    invalidInput: "Enter a wood volume greater than zero, for example 4.5.",
    woodOptions: {
      soft: "Soft deciduous (alder, aspen, poplar, etc.)",
      hardwood: "Hardwood species (oak, beech, hornbeam, etc.)",
      coniferous: "Coniferous (pine, spruce, fir, etc.)",
      african: "African hardwood (iroko, azobé, sapele, etc.)",
    },
    moistureOptions: {
      dry: "Up to 15%",
      medium: "Up to 35%",
      wet: "35–60%",
    },
    plurals: {
      day: { one: "day", other: "days" },
      hour: { one: "hour", other: "hours" },
    },
  },
  es: {
    locale: "es-ES",
    documentTitle: "Calculadora de producción de carbón vegetal",
    languageLabel: "Idioma",
    title: "Calculadora de producción de carbón vegetal",
    instruction: "Seleccione el tipo y la humedad de la madera e introduzca el volumen disponible en metros cúbicos.",
    woodLabel: "Tipo de madera",
    moistureLabel: "Humedad de la madera",
    woodInputLabel: "Volumen de madera disponible",
    woodInputHint: "Puede introducir decimales, por ejemplo 4,5",
    cubicUnit: "m³",
    timeLabel: "Tiempo de producción necesario",
    outputLabel: "Producción media de carbón vegetal",
    tonUnit: "t",
    disclaimer: "Todos los datos y resultados de los cálculos son aproximados.",
    invalidInput: "Introduzca un volumen de madera mayor que cero, por ejemplo 4,5.",
    woodOptions: {
      soft: "Frondosa blanda (aliso, álamo, chopo, etc.)",
      hardwood: "Madera dura (roble, haya, carpe, etc.)",
      coniferous: "Conífera (pino, abeto, pícea, etc.)",
      african: "Madera dura africana (iroko, azobé, sapeli, etc.)",
    },
    moistureOptions: {
      dry: "Hasta 15%",
      medium: "Hasta 35%",
      wet: "35–60%",
    },
    plurals: {
      day: { one: "día", other: "días" },
      hour: { one: "hora", other: "horas" },
    },
  },
};

const languageSelect = document.querySelector("#language-select");
const woodSelect = document.querySelector("#wood-type");
const moistureSelect = document.querySelector("#moisture");
const woodInput = document.querySelector("#wood-input");
const productionTime = document.querySelector("#production-time");
const charcoalOutput = document.querySelector("#charcoal-output");
const inputError = document.querySelector("#input-error");

let currentLanguage = "ru";

function fillSelect(select, options, selectedValue) {
  select.replaceChildren(
    ...Object.entries(options).map(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      return option;
    }),
  );
  select.value = selectedValue;
}

function parseVolume(value) {
  const normalized = value.trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d*(?:\.\d+)?$/.test(normalized)) return Number.NaN;
  return Number(normalized);
}

function formatNumber(value, digits = 2) {
  return new Intl.NumberFormat(translations[currentLanguage].locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

function pluralize(type, value) {
  const dictionary = translations[currentLanguage];
  const category = new Intl.PluralRules(dictionary.locale).select(value);
  const forms = dictionary.plurals[type];
  return forms[category] || forms.other;
}

function formatProductionTime(cycles, moistureKey) {
  const cycleHours = EXCEL_DATA.moistureLevels[moistureKey].cycleHours;
  const totalHours = cycles * cycleHours;
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const dayText = `${days} ${pluralize("day", days)}`;

  // The dry-wood Excel formula returns whole days only.
  if (moistureKey === "dry") return dayText;
  return `${dayText} ${hours} ${pluralize("hour", hours)}`;
}

function calculate() {
  const volume = parseVolume(woodInput.value);
  const dictionary = translations[currentLanguage];

  if (!Number.isFinite(volume) || volume <= 0) {
    inputError.textContent = dictionary.invalidInput;
    woodInput.setAttribute("aria-invalid", "true");
    return;
  }

  inputError.textContent = "";
  woodInput.removeAttribute("aria-invalid");

  const wood = EXCEL_DATA.woodTypes[woodSelect.value];
  const cycles = Math.ceil(volume / EXCEL_DATA.woodInputPerCycle);
  const consumptionCoefficient = EXCEL_DATA.woodInputPerCycle / wood.charcoalPerCycle;
  const output = volume / consumptionCoefficient;

  productionTime.textContent = formatProductionTime(cycles, moistureSelect.value);
  charcoalOutput.textContent = formatNumber(output);
}

function applyTranslations(language) {
  const dictionary = translations[language];
  const selectedWood = woodSelect.value || "soft";
  const selectedMoisture = moistureSelect.value || "dry";

  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = dictionary.documentTitle;
  languageSelect.setAttribute("aria-label", dictionary.languageLabel);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  fillSelect(woodSelect, dictionary.woodOptions, selectedWood);
  fillSelect(moistureSelect, dictionary.moistureOptions, selectedMoisture);
  calculate();
}

languageSelect.addEventListener("change", (event) => applyTranslations(event.target.value));
woodSelect.addEventListener("change", calculate);
moistureSelect.addEventListener("change", calculate);
woodInput.addEventListener("input", calculate);

applyTranslations(currentLanguage);
