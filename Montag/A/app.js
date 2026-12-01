const form = document.getElementById("ticket-form");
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
  };

  resultParagraph.textContent = `${meldungObj.etage}, ${meldungObj.raum}: ${meldungObj.problem}`;
  console.log(meldungObj);
};

// "submit" statt "click": So greift auch die required-Prüfung
form.addEventListener("submit", ausgabeFunction);
