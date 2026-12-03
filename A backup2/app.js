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
    themeToggleBtn.classList.replace(
      "btn-outline-secondary",
      "btn-outline-light"
    );
  } else {
    themeToggleBtn.textContent = "🌙 Dunkel";
    themeToggleBtn.classList.replace(
      "btn-outline-light",
      "btn-outline-secondary"
    );
  }
}

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-bs-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(newTheme);
});
//-------------MAIN CODE--------------------------------------------
const form = document.getElementById("ticket-form");
//const adresse = document.getElementById("building");
const etageSelect = document.getElementById("etage");
const raumSelect = document.getElementById("raum");
const textArea = document.getElementById("textarea");
const resultParagraph = document.getElementById("result-text");
const standortSelect = document.getElementById("Standort");
const ticketTableBody = document.getElementById("ticket-table-body");

// Gespeicherte Meldungen laden (leer, falls es noch keine gibt)
const meldungArray = JSON.parse(localStorage.getItem("meldungen")) || [];

const ausgabeFunction = (event) => {
  event.preventDefault(); // verhindert das Neuladen der Seite

  const meldungObj = {
    standort: standortSelect.options[standortSelect.selectedIndex].text,
    etage: etageSelect.options[etageSelect.selectedIndex].text,
    raum: raumSelect.options[raumSelect.selectedIndex].text,
    problem: textArea.value.trim(),
    //adress: adresse.value.trim(),
  };

  if (meldungObj.adress === "" && meldungObj.problem === "") {
    resultParagraph.textContent =
      "Bitte geben Sie eine Adresse und ein Problem ein.";
  } else if (meldungObj.problem === "") {
    resultParagraph.textContent = "Bitte geben Sie ein Problem ein.";
  } else if (meldungObj.adress === "") {
    resultParagraph.textContent = "Bitte geben Sie eine Adresse ein.";
  } else {
    // Nur gültige Meldungen speichern
    meldungArray.push(meldungObj);
    localStorage.setItem("meldungen", JSON.stringify(meldungArray));

    resultParagraph.textContent = `Ihre Meldung wurde erfolgreich gespeichert!\nStandort: ${meldungObj.standort}, ${meldungObj.etage}, ${meldungObj.raum},\nProblem: ${meldungObj.problem}`;
    form.reset();
  }

  console.log(meldungObj);
};

// Nur auf der Formular-Seite
if (form) {
  form.addEventListener("submit", ausgabeFunction);
}

// Nur auf der Support-Seite
if (ticketTableBody) {
  for (let i = 0; i < meldungArray.length; i++) {
    const zeile = document.createElement("tr");

    // Gespeicherten Status nehmen, sonst "Offen" (auch für alte Meldungen)
    const status = meldungArray[i].status || "Offen";

    const werte = [
      i + 1,
      //meldungArray[i].adress,
      meldungArray[i].standort,
      meldungArray[i].etage,
      meldungArray[i].raum,
      meldungArray[i].problem,
      "Offen",
    ];

    for (const wert of werte) {
      const zelle = document.createElement("td");
      zelle.textContent = wert;
      zeile.appendChild(zelle);
    }

    // Button "Erledigt" nur bei offenen Meldungen
    if (status === "Offen") {
      const statusZelle = zeile.lastChild;
      const button = document.createElement("button");
      button.textContent = "Erledigt";
      button.className = "btn btn-success btn-sm ms-2";
      button.setAttribute("data-bs-toggle", "tooltip");
      button.setAttribute("data-bs-placement", "bottom");
      button.setAttribute("title", "Klicken, wenn das Ticket erledigt ist");

      button.addEventListener("click", () => {
        meldungArray[i].status = "Done";
        localStorage.setItem("meldungen", JSON.stringify(meldungArray));
        statusZelle.textContent = "Done"; // ersetzt auch den Button
      });

      statusZelle.appendChild(button);
    }

    ticketTableBody.appendChild(zeile);
  }
}
