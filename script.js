const langBtn = document.getElementById("langBtn");
const texts = document.querySelectorAll("[data-fr]");
let french = false;
const say = (en, fr) => (french ? fr : en);
const get = (id) => document.getElementById(id);

texts.forEach((el) => (el.dataset.en = el.textContent));

// Booking on WhatsApp
get("bookingForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const message = [
    say("Hello NadNails! I would like to book.", "Bonjour NadNails ! Je voudrais réserver."),
    say("Name: ", "Nom : ") + get("name").value,
    say("Service: ", "Prestation : ") + get("service").value,
    say("Nails I want: ", "Ongles souhaités : ") + get("details").value,
    "Budget: " + get("budget").value + " FCFA",
    "Date: " + get("date").value,
    say("Time: ", "Heure : ") + get("time").value
  ].join("\n");
  window.open("https://wa.me/237655219018?text=" + encodeURIComponent(message), "_blank");
});

// Inspo preview
get("inspo").addEventListener("change", function () {
  get("preview").hidden = !this.files[0];
  if (this.files[0]) get("preview").src = URL.createObjectURL(this.files[0]);
});

// Menu, banner and footer
const nav = document.createElement("nav");
const banner = document.createElement("div");
banner.className = "banner";
const footer = document.createElement("footer");
document.body.prepend(nav, banner);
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

// Languages
function draw() {
  texts.forEach((el) => (el.textContent = say(el.dataset.en, el.dataset.fr)));
  langBtn.textContent = say("Français", "English");
  nav.innerHTML = "<b>NadNails</b><div><a href='#services'>Services</a><a href='#work'>" +
    say("My work", "Créations") + "</a><a href='#booking'>" + say("Book", "Réserver") + "</a></div>";
  banner.innerHTML = "<span>" + say("💅🏾 Book your set today ✨ NadNails 💖",
    "💅🏾 Réservez votre pose ✨ NadNails 💖") + "</span>";
  footer.innerHTML = "<b>NadNails</b><p>" + say("Beautiful nails, made for you",
    "De beaux ongles, faits pour vous") + "</p><small>© " + new Date().getFullYear() + " NadNails · Douala</small>";
  surprise.textContent = say("🎲 Surprise me", "🎲 Surprenez-moi");
  tryOn.querySelector("h2").textContent = say("Try a colour", "Essayez une couleur");
  useBtn.textContent = say("Use this colour", "Choisir cette couleur");
}
langBtn.addEventListener("click", function () {
  french = !french;
  draw();
});
draw();

// Sparkles
setInterval(function () {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = "✨";
  s.style.left = Math.random() * 95 + "vw";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 5000);
}, 900);