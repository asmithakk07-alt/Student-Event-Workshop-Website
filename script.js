const menuToggle = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigationLinks.classList.toggle("is-open", !isExpanded);
});

navigationLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navigationLinks.classList.remove("is-open");
  }
});

const countdown = document.querySelector("#countdown");
const countdownLabel = document.querySelector("#countdown-label");
const workshops = Array.from(document.querySelectorAll(".workshop-card")).map((card) => ({
  title: card.querySelector("h3").textContent,
  date: new Date(card.dataset.workshopDate).getTime()
}));
const countdownParts = {
  days: document.querySelector("#countdown-days"),
  hours: document.querySelector("#countdown-hours"),
  minutes: document.querySelector("#countdown-minutes"),
  seconds: document.querySelector("#countdown-seconds")
};
let countdownInterval;

function updateCountdown() {
  const nextWorkshop = workshops.find((workshop) => workshop.date > Date.now());

  if (!nextWorkshop) {
    countdownLabel.textContent = "THANKS FOR A GREAT SEMESTER";
    countdown.innerHTML = '<p class="countdown-ended">All workshops have wrapped up. Check back soon for new dates!</p>';
    window.clearInterval(countdownInterval);
    return;
  }

  countdownLabel.textContent = `UP NEXT · ${nextWorkshop.title.toUpperCase()}`;
  const remaining = nextWorkshop.date - Date.now();
  countdownParts.days.textContent = String(Math.floor(remaining / 86400000)).padStart(2, "0");
  countdownParts.hours.textContent = String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0");
  countdownParts.minutes.textContent = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
  countdownParts.seconds.textContent = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
}

updateCountdown();
countdownInterval = window.setInterval(updateCountdown, 1000);

const registrationForm = document.querySelector("#registration-form");
const formMessage = document.querySelector("#form-message");

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  if (!registrationForm.checkValidity()) {
    registrationForm.reportValidity();
    return;
  }

  const studentName = registrationForm.elements.name.value.trim();
  const workshopName = registrationForm.elements.workshop.value;
  formMessage.textContent = `Thanks, ${studentName}! You're registered for ${workshopName}.`;
  registrationForm.reset();
});
