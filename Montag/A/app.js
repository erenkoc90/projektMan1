
// --- Theme logic ---
const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

// 
const savedTheme = localStorage.getItem("theme") || "light";
setTheme(savedTheme);

function setTheme(theme) {
  htmlElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);
  
  if (theme === "dark") {
    themeToggleBtn.textContent = "☀️ Hell";
    themeToggleBtn.classList.replace("btn-outline-secondary", "btn-outline-light");
  } else {
    themeToggleBtn.textContent = "🌙 Dunkel";
    themeToggleBtn.classList.replace("btn-outline-light", "btn-outline-secondary");
  }
}

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-bs-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(newTheme);
});

const form = document.getElementById("ticket-form");
const adresse = document.getElementById("building");
const etageSelect = document.getElementById("etage");
const raumSelect = document.getElementById("raum");
const textArea = document.getElementById("textarea");
const resultParagraph = document.getElementById("result-text");

const ausgabeFunction = (event) => {
  event.preventDefault(); // verhindert das Neuladen der Seite

  // Werte erst beim Absenden lesen
  const meldungObj = {
    etage: etageSelect.options[etageSelect.selectedIndex].text,
    raum: raumSelect.options[raumSelect.selectedIndex].text,
    problem: textArea.value.trim(),
    adress: adresse.value.trim(),
  };

  resultParagraph.textContent = `Ort: ${meldungObj.adress}, ${meldungObj.etage}, ${meldungObj.raum},\n${meldungObj.problem}`;
  if (meldungObj.adress === "" && meldungObj.problem === "") {
    resultParagraph.textContent =
      "Bitte geben Sie eine Adresse und ein Problem ein.";
  } else if (meldungObj.problem === "") {
    resultParagraph.textContent =
      "Bitte geben Sie eine Adresse und ein Problem ein.";
  } else if (meldungObj.adress === "") {
    resultParagraph.textContent = "Bitte geben Sie eine Adresse ein.";
  }

  console.log(meldungObj);
};

// "submit" statt "click": So greift auch die required-Prüfung
form.addEventListener("submit", ausgabeFunction);
