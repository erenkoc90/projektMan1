"use strict";

/* --------------------------------------------------------------------------
 * WLAN-Störung melden – Formularlogik
 * Deckt den Backlog ab:
 *   1. Ort erfassen
 *   2. Lokalen Support ausgeben
 *   3. Reine Leerzeichen abweisen
 *   4. Leere Pflichtfelder erkennen
 *   5. Fehlerbeschreibung erfassen
 *   6. Hilfe zur Raumangabe bereitstellen (siehe index.html)
 * ------------------------------------------------------------------------ */

// Fiktive Kontaktdaten für die Übung – keine echten Personen oder Nummern.
const SUPPORT = Object.freeze({
  name: "IT-Service · Lokaler Support",
  telefon: "+49 30 1234-5678",
  telefonLink: "+493012345678",
  email: "support@wlan-uebung.example",
  raum: "Raum 0.04 (Erdgeschoss)",
  zeiten: "Montag bis Freitag, 8:00–16:00 Uhr",
});

const form = document.getElementById("ticket-form");
const etage = document.getElementById("etage");
const raum = document.getElementById("raum");
const beschreibung = document.getElementById("beschreibung");
const zaehler = document.getElementById("beschreibung-zaehler");
const status = document.getElementById("status");
const ergebnis = document.getElementById("result");

const MAX_ZEICHEN = Number(beschreibung.getAttribute("maxlength")) || 500;

/* ----------------------------- Hilfsfunktionen ---------------------------- */

function element(tag, klasse, text) {
  const node = document.createElement(tag);
  if (klasse) {
    node.className = klasse;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function fehlerElement(feld) {
  return document.getElementById(`${feld.id}-fehler`);
}

function setzeFehler(feld, meldung) {
  const hinweis = fehlerElement(feld);
  feld.classList.add("is-invalid");
  feld.setAttribute("aria-invalid", "true");
  if (hinweis) {
    hinweis.textContent = meldung;
  }
}

function entferneFehler(feld) {
  const hinweis = fehlerElement(feld);
  feld.classList.remove("is-invalid");
  feld.removeAttribute("aria-invalid");
  if (hinweis) {
    hinweis.textContent = "";
  }
  // Alte Statusmeldung ausblenden, sobald kein Feld mehr fehlerhaft ist.
  if (!form.querySelector(".is-invalid")) {
    status.textContent = "";
    status.className = "status";
  }
}

function entferneAlleFehler() {
  [etage, raum, beschreibung].forEach(entferneFehler);
}

function zeigeStatus(text, art) {
  status.textContent = text;
  status.className = `status ${art}`;
}

function aktualisiereZaehler() {
  zaehler.textContent = `${beschreibung.value.length} / ${MAX_ZEICHEN} Zeichen`;
}

function ausgewaehlterText(select) {
  const option = select.selectedOptions[0];
  return option ? option.textContent.trim() : "";
}

/* ------------------------------- Prüfung -------------------------------- */

// Liefert eine Liste von Fehlern. Ein Feld gilt als leer, wenn sein Wert
// nicht existiert oder nur aus Leerzeichen besteht.
function pruefeFormular() {
  const fehler = [];

  if (!etage.value) {
    fehler.push({
      feld: etage,
      meldung: "Bitte wählen Sie eine Etage aus.",
    });
  }

  if (!raum.value) {
    fehler.push({
      feld: raum,
      meldung: "Bitte wählen Sie einen Raum aus.",
    });
  }

  const text = beschreibung.value;
  if (text.length === 0) {
    fehler.push({
      feld: beschreibung,
      meldung: "Bitte geben Sie eine Fehlerbeschreibung ein.",
    });
  } else if (text.trim().length === 0) {
    fehler.push({
      feld: beschreibung,
      meldung:
        "Die Fehlerbeschreibung darf nicht nur aus Leerzeichen bestehen.",
    });
  }

  return fehler;
}

/* ------------------------------- Ergebnis -------------------------------- */

function ticketNummer(zeitpunkt) {
  const jahr = zeitpunkt.getFullYear();
  const monat = String(zeitpunkt.getMonth() + 1).padStart(2, "0");
  const tag = String(zeitpunkt.getDate()).padStart(2, "0");
  const zufall = Math.floor(1000 + Math.random() * 9000);
  return `WLAN-${jahr}${monat}${tag}-${zufall}`;
}

function supportBlock() {
  const block = element("div", "support-block");
  block.appendChild(element("p", "support-name", SUPPORT.name));

  const liste = element("ul", "support-liste");

  const telefon = element("li");
  telefon.append("Telefon: ");
  const telefonLink = element("a", null, SUPPORT.telefon);
  telefonLink.href = `tel:${SUPPORT.telefonLink}`;
  telefon.appendChild(telefonLink);
  liste.appendChild(telefon);

  const mail = element("li");
  mail.append("E-Mail: ");
  const mailLink = element("a", null, SUPPORT.email);
  mailLink.href = `mailto:${SUPPORT.email}`;
  mail.appendChild(mailLink);
  liste.appendChild(mail);

  liste.appendChild(element("li", null, `Raum: ${SUPPORT.raum}`));
  liste.appendChild(element("li", null, `Servicezeiten: ${SUPPORT.zeiten}`));

  block.appendChild(liste);
  return block;
}

function zeigeErgebnis(ticket) {
  ergebnis.replaceChildren();

  ergebnis.appendChild(element("h2", null, "Ihre Meldung ist eingegangen"));

  ergebnis.appendChild(
    element(
      "p",
      null,
      "Vielen Dank. Bitte notieren Sie sich die Ticketnummer für Rückfragen.",
    ),
  );

  const daten = element("dl", "ticket-daten");
  const zeilen = [
    ["Ticket", ticket.nummer],
    ["Ort", `${ticket.etage} · ${ticket.raum}`],
    ["Zeitpunkt", ticket.zeitpunkt],
  ];

  zeilen.forEach(([bezeichnung, wert]) => {
    daten.appendChild(element("dt", null, bezeichnung));
    daten.appendChild(element("dd", null, wert));
  });

  daten.appendChild(element("dt", null, "Fehlerbeschreibung"));
  daten.appendChild(element("dd", "beschreibung", ticket.beschreibung));

  ergebnis.appendChild(daten);

  const kontakt = element("div", "ergebnis-support");
  kontakt.appendChild(
    element(
      "p",
      null,
      "Bei dringenden Störungen wenden Sie sich direkt an den lokalen Support:",
    ),
  );
  kontakt.appendChild(supportBlock());
  ergebnis.appendChild(kontakt);

  ergebnis.appendChild(
    element(
      "p",
      "hinweis",
      "Hinweis: Diese Übungsseite speichert die Meldung nur im Browser. Es wird nichts versendet.",
    ),
  );

  ergebnis.hidden = false;
  ergebnis.focus({ preventScroll: true });
  ergebnis.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* -------------------------------- Ablauf -------------------------------- */

form.addEventListener("submit", (event) => {
  event.preventDefault();
  entferneAlleFehler();

  const fehler = pruefeFormular();

  if (fehler.length > 0) {
    fehler.forEach(({ feld, meldung }) => setzeFehler(feld, meldung));
    zeigeStatus(
      fehler.length === 1
        ? "Bitte korrigieren Sie das markierte Feld."
        : `Bitte korrigieren Sie die ${fehler.length} markierten Felder.`,
      "status-fehler",
    );
    fehler[0].feld.focus();
    ergebnis.hidden = true;
    return;
  }

  const zeitpunkt = new Date();
  const ticket = {
    nummer: ticketNummer(zeitpunkt),
    etage: ausgewaehlterText(etage),
    raum: ausgewaehlterText(raum),
    beschreibung: beschreibung.value.trim(),
    zeitpunkt: new Intl.DateTimeFormat("de-DE", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(zeitpunkt),
  };

  zeigeErgebnis(ticket);
  zeigeStatus(
    "Meldung erfasst. Die Bestätigung steht direkt unter dem Formular.",
    "status-erfolg",
  );

  form.reset();
  aktualisiereZaehler();
});

// Fehlermarkierungen verschwinden, sobald die Eingabe gültig ist.
etage.addEventListener("change", () => {
  if (etage.value) {
    entferneFehler(etage);
  }
});

raum.addEventListener("change", () => {
  if (raum.value) {
    entferneFehler(raum);
  }
});

beschreibung.addEventListener("input", () => {
  aktualisiereZaehler();
  if (
    beschreibung.classList.contains("is-invalid") &&
    beschreibung.value.trim().length > 0
  ) {
    entferneFehler(beschreibung);
  }
});

/* -------------------------------- Start --------------------------------- */

document.getElementById("support-info").appendChild(supportBlock());
aktualisiereZaehler();
