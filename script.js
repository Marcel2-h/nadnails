// ===== YOUR PAYMENT DETAILS: edit only the words between the quotes =====
const deposit = {
  momoNumber: "678757331",
  momoName: "Hope Nadine",
  omNumber: "655219018",
  omName: "Nah Mercy"
};
// =========================================================================

const langBtn = document.getElementById("langBtn");
const texts = document.querySelectorAll("[data-fr]");
let french = false;
const say = (en, fr) => (french ? fr : en);
const get = (id) => document.getElementById(id);

texts.forEach((el) => (el.dataset.en = el.textContent));

// Booking on WhatsApp (uploads the inspo photo first)
get("bookingForm").addEventListener("submit", async function (event) {
  event.preventDefault();
  const button = event.submitter;
  const original = button.textContent;
  let photoLink = "";
  const file = get("inspo").files[0];

  if (file) {
    button.disabled = true;
    button.textContent = say("Sending your photo...", "Envoi de votre photo...");
    try {
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "nadnails");
      const res = await fetch("https://api.cloudinary.com/v1_1/ocgwifss/image/upload", {
        method: "POST",
        body: data
      });
      const json = await res.json();
      photoLink = json.secure_url || "";
    } catch (e) {
      photoLink = "";
    }
    button.disabled = false;
    button.textContent = original;
  }

  const lines = [
    say("Hello NadNails! I would like to book.", "Bonjour NadNails ! Je voudrais réserver."),
    say("Name: ", "Nom : ") + get("name").value,
    say("Service: ", "Prestation : ") + get("service").value,
    say("Nails I want: ", "Ongles souhaités : ") + get("details").value,
    "Budget: " + get("budget").value + " FCFA",
    "Date: " + get("date").value,
    say("Time: ", "Heure : ") + get("time").value
  ];
  if (photoLink) lines.push(say("Inspo photo: ", "Photo d'inspiration : ") + photoLink);

  done.hidden = false;
  window.location.href = "https://wa.me/237655219018?text=" + encodeURIComponent(lines.join("\n"));
});

// Inspo preview
get("inspo").addEventListener("change", function () {
  get("preview").hidden = !this.files[0];
  if (this.files[0]) get("preview").src = URL.createObjectURL(this.files[0]);
});

// Menu and footer
const nav = document.createElement("nav");
const footer = document.createElement("footer");
document.body.prepend(nav);
document.body.appendChild(footer);
document.querySelector("ul").closest("section").id = "services";
document.querySelector(".gallery").closest("section").id = "work";

// Surprise me button
const surprise = document.createElement("button");
surprise.type = "button";
surprise.className = "surprise";
get("details").after(surprise);
const ideas = [
  ["French tips with pink chrome", "French avec chrome rose"],
  ["Red glossy almond nails", "Ongles amande rouge brillant"],
  ["Nude with gold lines", "Nude avec lignes dorées"],
  ["Baby pink with pearls", "Rose poudré avec perles"]
];
surprise.addEventListener("click", function () {
  const idea = ideas[Math.floor(Math.random() * ideas.length)];
  get("details").value = say(idea[0], idea[1]);
});

// Colour try-on
const colours = [["#e0527f", "Pink", "Rose"], ["#b3001b", "Red", "Rouge"], ["#e8b9a0", "Nude", "Nude"],
  ["#6a1b4d", "Plum", "Prune"], ["#d4a857", "Gold", "Doré"], ["#222222", "Black", "Noir"]];
let chosen = colours[0];
const tryOn = document.createElement("section");
tryOn.innerHTML = "<h2></h2><div class='hand'>" + "<span class='nail'></span>".repeat(5) +
  "</div><div class='swatches'></div><p class='center'><button type='button'></button></p>";
get("booking").before(tryOn);
const useBtn = tryOn.querySelector(".center button");

function paint(colour) {
  chosen = colour;
  tryOn.querySelectorAll(".nail").forEach((n) => (n.style.backgroundColor = colour[0]));
}
colours.forEach(function (colour) {
  const swatch = document.createElement("button");
  swatch.type = "button";
  swatch.className = "swatch";
  swatch.style.background = colour[0];
  swatch.addEventListener("click", () => paint(colour));
  tryOn.querySelector(".swatches").appendChild(swatch);
});
paint(chosen);
useBtn.addEventListener("click", function () {
  get("details").value = say("Colour: " + chosen[1], "Couleur : " + chosen[2]);
  get("details").scrollIntoView({ block: "center" });
});

// Policies, deposit, confirmation, privacy
// EDIT THE TEXT INSIDE THE QUOTES. Keep the quotes and commas.
const rules = [
  ["A deposit is needed to confirm your appointment.", "Un acompte est nécessaire pour confirmer votre rendez-vous."],
  ["Please cancel at least 24 hours before.", "Merci d'annuler au moins 24 heures avant."],
  ["Please arrive on time. Late arrivals may be shortened.", "Merci d'arriver à l'heure. Un retard peut raccourcir la prestation."],
  ["To reschedule, message me on WhatsApp.", "Pour reporter, écrivez-moi sur WhatsApp."]
];
const policies = document.createElement("section");
get("booking").before(policies);
const depositBox = document.createElement("section");
get("booking").before(depositBox);
const done = document.createElement("p");
done.className = "done";
done.hidden = true;
get("bookingForm").after(done);
const privacy = document.createElement("section");
privacy.className = "privacy";
document.body.insertBefore(privacy, footer);

// Languages (everything that changes with the language is here)
function draw() {
  texts.forEach((el) => (el.textContent = say(el.dataset.en, el.dataset.fr)));
  langBtn.textContent = say("Français", "English");
  nav.innerHTML = "<b>NadNails</b><div><a href='#services'>Services</a><a href='#work'>" +
    say("My work", "Créations") + "</a><a href='#booking'>" + say("Book", "Réserver") + "</a></div>";
  footer.innerHTML = "<b>NadNails</b><p>" + say("Beautiful nails, made for you",
    "De beaux ongles, faits pour vous") + "</p><small>© " + new Date().getFullYear() + " NadNails · Douala</small>";
  surprise.textContent = say("🎲 Surprise me", "🎲 Surprenez-moi");
  tryOn.querySelector("h2").textContent = say("Try a colour", "Essayez une couleur");
  useBtn.textContent = say("Use this colour", "Choisir cette couleur");
  policies.innerHTML = "<h2>" + say("Appointment policies", "Conditions de rendez-vous") +
    "</h2><ol class='steps'>" + rules.map((r) => "<li>" + say(r[0], r[1]) + "</li>").join("") + "</ol>";
  depositBox.innerHTML = "<h2>" + say("Deposit", "Acompte") + "</h2><div class='pay'>" +
    "<p>" + say("To confirm your appointment, send a deposit to one of these numbers:",
      "Pour confirmer votre rendez-vous, envoyez un acompte à l'un de ces numéros :") + "</p>" +
    "<p>📱 <b>MTN MoMo:</b> " + deposit.momoNumber + " (" + deposit.momoName + ")</p>" +
    "<p>🟠 <b>Orange Money:</b> " + deposit.omNumber + " (" + deposit.omName + ")</p>" +
    "<p>" + say("Then send a screenshot of the payment on WhatsApp.",
      "Envoyez ensuite la capture d'écran du paiement sur WhatsApp.") + "</p></div>";
  done.textContent = say("✅ Almost done! Press Send in WhatsApp. Your booking is confirmed when I reply.",
    "✅ Presque fini ! Appuyez sur Envoyer dans WhatsApp. Le rendez-vous est confirmé quand je réponds.");
  privacy.innerHTML = "<details><summary>" + say("Privacy notice", "Confidentialité") + "</summary><p>" +
    say("Your details are only used to arrange your appointment. They are sent to NadNails through WhatsApp. If you add an inspo photo, it is stored online and a link to it is sent to NadNails.",
      "Vos informations servent uniquement à organiser votre rendez-vous. Elles sont envoyées à NadNails par WhatsApp. Si vous ajoutez une photo d'inspiration, elle est stockée en ligne et un lien vers celle-ci est envoyé à NadNails.") +
    "</p></details>";
}
langBtn.addEventListener("click", function () {
  french = !french;
  draw();
});
draw();

// ---- Fancy deposit: cards, floating button, popup ----
const payBtn = document.createElement("button");
payBtn.type = "button";
payBtn.className = "pay-float";
const modal = document.createElement("div");
modal.className = "modal";
modal.hidden = true;
document.body.append(payBtn, modal);

function cards() {
  const copy = say("Copy number", "Copier le numéro");
  return "<div class='cards'>" +
    "<div class='card momo'><span class='brand'>MTN MoMo</span><b class='num'>" + deposit.momoNumber +
    "</b><small>" + deposit.momoName + "</small><button type='button' class='copy' data-copy='" +
    deposit.momoNumber + "'>" + copy + "</button></div>" +
    "<div class='card om'><span class='brand'>Orange Money</span><b class='num'>" + deposit.omNumber +
    "</b><small>" + deposit.omName + "</small><button type='button' class='copy' data-copy='" +
    deposit.omNumber + "'>" + copy + "</button></div></div>";
}

function drawPay() {
  const intro = "<p class='center'>" + say("To confirm your appointment, send a deposit to one of these numbers:",
    "Pour confirmer votre rendez-vous, envoyez un acompte à l'un de ces numéros :") + "</p>";
  const after = "<p class='center'>" + say("Then send a screenshot of the payment on WhatsApp.",
    "Envoyez ensuite la capture d'écran du paiement sur WhatsApp.") + "</p>";
  depositBox.innerHTML = "<h2>" + say("Deposit", "Acompte") + "</h2>" + intro + cards() + after;
  modal.innerHTML = "<div class='sheet'><button type='button' class='close'>✕</button><h2>" +
    say("Pay your deposit", "Payer l'acompte") + "</h2>" + intro + cards() + after + "</div>";
  payBtn.textContent = say("💰 Pay deposit", "💰 Payer l'acompte");
}
drawPay();
langBtn.addEventListener("click", drawPay);

payBtn.addEventListener("click", function () { modal.hidden = false; });
modal.addEventListener("click", function (e) {
  if (e.target === modal || e.target.closest(".close")) modal.hidden = true;
});
document.addEventListener("click", function (e) {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  try {
    navigator.clipboard.writeText(b.dataset.copy);
    b.textContent = say("Copied ✓", "Copié ✓");
    setTimeout(function () { b.textContent = say("Copy number", "Copier le numéro"); }, 1500);
  } catch (err) {}
});

// ---- Google Maps button ----
const place = "Bonaberi, Douala, Cameroon"; // change to your salon name or exact address
const mapUrl = ""; // https://maps.app.goo.gl/nz22oKUZxusr7g9L8optional: 
const mapLink = document.createElement("a");
mapLink.className = "btn map";
mapLink.target = "_blank";
mapLink.rel = "noopener";
document.querySelector(".contact").appendChild(mapLink);
function drawMap() {
  mapLink.href = mapUrl || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place));
  mapLink.textContent = say("📍 Get directions", "📍 Itinéraire");
}
drawMap();
langBtn.addEventListener("click", drawMap);