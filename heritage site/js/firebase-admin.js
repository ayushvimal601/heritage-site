
function renderFirebaseBookingsTable(bookings) {
  const body = document.getElementById("fb-bookings-body");
  if (!body) return;

  if (bookings.length === 0) {
    body.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No live Firebase bookings yet — book a slot on the site to see it appear here instantly.</td></tr>`;
    return;
  }

  // newest first
  const sorted = [...bookings].sort((a, b) =>
    (b.bookedAt || "").localeCompare(a.bookedAt || ""),
  );

  body.innerHTML = sorted
    .map(
      (b) => `
    <tr>
      <td>${b.monumentName || "—"}</td>
      <td>${b.popular ? "Popular" : "Hidden Gem"}</td>
      <td>${b.date || "—"} · ${b.slot || "—"}</td>
      <td>${b.visitors ?? "—"}</td>
      <td><span class="badge ${b.status === "Confirmed" ? "badge-confirmed" : "badge-pending"}">${b.status || "Confirmed"}</span></td>
    </tr>
  `,
    )
    .join("");
}

function renderFirebaseStats(bookings, guideRequests) {
  const totalBookings = bookings.length;
  const totalVisitors = bookings.reduce(
    (sum, b) => sum + (Number(b.visitors) || 0),
    0,
  );
  const totalGuideRequests = guideRequests.length;

  const el = document.getElementById("fb-stat-grid");
  if (!el) return;

  el.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Total Bookings (Firebase)</div>
      <div class="stat-value">${totalBookings}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total Visitors (Firebase)</div>
      <div class="stat-value">${totalVisitors}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Guide Requests (Firebase)</div>
      <div class="stat-value">${totalGuideRequests}</div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  if (!window.firebaseListenBookings || !window.firebaseListenGuideRequests)
    return;

  let latestBookings = [];
  let latestGuideRequests = [];

  window.firebaseListenBookings((bookings) => {
    latestBookings = bookings;
    renderFirebaseBookingsTable(latestBookings);
    renderFirebaseStats(latestBookings, latestGuideRequests);
  });

  window.firebaseListenGuideRequests((requests) => {
    latestGuideRequests = requests;
    renderFirebaseStats(latestBookings, latestGuideRequests);
  });
});
