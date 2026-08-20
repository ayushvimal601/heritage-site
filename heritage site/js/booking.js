
const TIME_SLOTS = [
  "9:00 AM",
  "10:30 AM",
  "12:00 PM",
  "1:30 PM",
  "3:00 PM",
  "4:30 PM",
];

function getBookings() {
  return JSON.parse(localStorage.getItem("heritage_bookings") || "[]");
}
function saveBookings(list) {
  localStorage.setItem("heritage_bookings", JSON.stringify(list));
}

function getMonumentFromURL() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  return MONUMENTS.find((m) => m.id === id) || MONUMENTS[0];
}

let selectedSlot = null;
const monument = getMonumentFromURL();
const today = new Date().toISOString().split("T")[0];  

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("booking-title").textContent =
    `Book: ${monument.name}`;
  document.getElementById("booking-sub").textContent =
    `${monument.location} — choose a date and slot below.`;
  document.getElementById("t-monument").textContent = monument.name;
  document.getElementById("t-location").textContent = monument.location;

const dateInput = document.getElementById("visit-date");

dateInput.value = today;
dateInput.min = today; 
dateInput.addEventListener("change", updateTicket);

  renderSlots();
  document
    .getElementById("visitor-count")
    .addEventListener("input", updateTicket);
  document
    .getElementById("confirm-btn")
    .addEventListener("click", confirmBooking);
});

function renderSlots() {
  const wrap = document.getElementById("slot-grid");
  const existing = getBookings().filter(
    (b) =>
      b.monumentId === monument.id &&
      b.date === document.getElementById("visit-date").value,
  );

  wrap.innerHTML = "";
  TIME_SLOTS.forEach((slot) => {
    const bookedForSlot = existing
      .filter((b) => b.slot === slot)
      .reduce((sum, b) => sum + b.visitors, 0);
    const isFull = bookedForSlot >= 40; 
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slot-btn" + (isFull ? " full" : "");
    btn.textContent = slot;
    if (!isFull) {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".slot-btn")
          .forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedSlot = slot;
        updateTicket();
      });
    }
    wrap.appendChild(btn);
  });
}
function updateTicket() {
  const visitorInput = document.getElementById("visitor-count");
  let val = parseInt(visitorInput.value, 10);

  if (isNaN(val) || val < 1) val = 1;
  if (val > 10) val = 10;
  visitorInput.value = val; 

  document.getElementById("t-date").textContent =
    document.getElementById("visit-date").value || "—";
  document.getElementById("t-slot").textContent = selectedSlot || "—";
  document.getElementById("t-visitors").textContent = val;
}

function confirmBooking() {
  const date = document.getElementById("visit-date").value;
  const visitors =
    parseInt(document.getElementById("visitor-count").value, 10) || 1;

  if (!date || !selectedSlot) {
    alert("Please choose a date and a time slot first.");
    return;
  }
  if (date < today) {
    alert("Please select a valid upcoming date.");
    return;
  }

  const newBooking = {
    id: "bk_" + Date.now(),
    monumentId: monument.id,
    monumentName: monument.name,
    popular: monument.popular,
    date,
    slot: selectedSlot,
    visitors,
    status: "Confirmed",
    bookedAt: new Date().toISOString(),
  };

  const bookings = getBookings();
  bookings.push(newBooking);
  saveBookings(bookings);

   document.dispatchEvent(new CustomEvent("booking:confirmed", { detail: newBooking }));

  if (window.firebaseAddBooking) {
    window.firebaseAddBooking(newBooking);
  }

  document.getElementById("t-status").textContent = "Confirmed";
  document.getElementById("t-status").className = "badge badge-confirmed";
  document.getElementById("confirm-btn").textContent = "Booked ✓";
  document.getElementById("confirm-btn").disabled = true;
  renderSlots();
}