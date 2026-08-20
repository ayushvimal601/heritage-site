// ============ Book a Guide Logic ============

document.addEventListener("DOMContentLoaded", () => {
  const popularBtn = document.getElementById("toggle-popular");
  const hiddenBtn = document.getElementById("toggle-hidden");
  const select = document.getElementById("guide-monument");
  

  function populate(isPopular) {
    select.innerHTML = MONUMENTS.filter((m) => m.popular === isPopular)
      .map((m) => `<option value="${m.id}">${m.name} — ${m.location}</option>`)
      .join("");
      dateInput.min = today;
  }

  popularBtn.addEventListener("click", () => {
    popularBtn.classList.add("active");
    hiddenBtn.classList.remove("active");
    populate(true);
  });
  hiddenBtn.addEventListener("click", () => {
    hiddenBtn.classList.add("active");
    popularBtn.classList.remove("active");
    populate(false);
  });

  populate(true); // default view

  document.getElementById("guide-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const monument = MONUMENTS.find((m) => m.id === select.value);

    // save alongside bookings so admin dashboard can see guide requests too
    const guideRequests = JSON.parse(
      localStorage.getItem("heritage_guide_requests") || "[]",
    );
    guideRequests.push({
      id: "gr_" + Date.now(),
      monumentId: monument.id,
      monumentName: monument.name,
      popular: monument.popular,
      date: document.getElementById("guide-date").value,
      time: document.getElementById("guide-time").value,
      visitors: parseInt(document.getElementById("guide-visitors").value, 10),
      name: document.getElementById("guide-name").value,
      contact: document.getElementById("guide-contact").value,
    });
    localStorage.setItem(
      "heritage_guide_requests",
      JSON.stringify(guideRequests),
    );

    document.getElementById("confirm-monument").textContent = monument.name;
    document.getElementById("guide-confirmation").style.display = "block";
    document.getElementById("guide-form").reset();
    populate(popularBtn.classList.contains("active"));
  });
});
