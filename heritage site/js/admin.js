const ADMIN_TIME_SLOTS = [
  "9:00 AM",
  "10:30 AM",
  "12:00 PM",
  "1:30 PM",
  "3:00 PM",
  "4:30 PM",
];
let currentFilter = "all";
let liveFirebaseBookings = [];

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

// ---- Fixed small seed (2-3 filler entries so dashboard isn't empty) ----
function generateSeedBookings() {
  const today = todayStr();
  const picks = [...MONUMENTS].sort(() => 0.5 - Math.random()).slice(0, 3);
  return picks.map((m, i) => ({
    id: "seed_" + m.id,
    monumentId: m.id,
    monumentName: m.name,
    popular: m.popular,
    date: today,
    slot: ADMIN_TIME_SLOTS[i % ADMIN_TIME_SLOTS.length],
    visitors: 3 + Math.floor(Math.random() * 8),
    status: "Confirmed",
    bookedAt: new Date().toISOString(),
  }));
}

const seedBookings = generateSeedBookings();


function getAllBookings() {
  return [...seedBookings, ...liveFirebaseBookings];
}


function calculateDailyStats(bookings) {
  const today = todayStr();
  const todays = bookings.filter((b) => b.date === today);

  const totalSlots = todays.length;
  const totalVisitors = todays.reduce(
    (sum, b) => sum + (Number(b.visitors) || 0),
    0,
  );

  const perMonument = {};
  todays.forEach((b) => {
    perMonument[b.monumentName] =
      (perMonument[b.monumentName] || 0) + (Number(b.visitors) || 0);
  });
  let topMonument = "—";
  let topCount = 0;
  Object.entries(perMonument).forEach(([name, count]) => {
    if (count > topCount) {
      topCount = count;
      topMonument = name;
    }
  });

  const totalCapacity = MONUMENTS.reduce((sum, m) => sum + m.capacity, 0);
  const capacityLeft = Math.max(totalCapacity - totalVisitors, 0);

  return { totalSlots, totalVisitors, topMonument, capacityLeft, todays };
}

// ---- Overview stat cards ----
function renderOverviewCards(stats) {
  const grid = document.getElementById("stat-grid");
  grid.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Slots Booked Today</div>
      <div class="stat-value">${stats.totalSlots}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Visitors Today</div>
      <div class="stat-value">${stats.totalVisitors}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Most Booked Monument</div>
      <div class="stat-value" style="font-size:1.4rem;">${stats.topMonument}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Capacity Remaining</div>
      <div class="stat-value">${stats.capacityLeft}</div>
    </div>
  `;
}

// ---- Day-wise bar chart ----
function renderChart(todaysBookings, filterType) {
  const filtered = filterByMonumentType(todaysBookings, filterType);

  const perSlot = {};
  ADMIN_TIME_SLOTS.forEach((s) => (perSlot[s] = 0));
  filtered.forEach((b) => {
    perSlot[b.slot] = (perSlot[b.slot] || 0) + (Number(b.visitors) || 0);
  });

  const max = Math.max(...Object.values(perSlot), 1);
  const chart = document.getElementById("bar-chart");
  chart.innerHTML = ADMIN_TIME_SLOTS.map((slot) => {
    const value = perSlot[slot];
    const heightPct = Math.max((value / max) * 100, 4);
    return `
      <div class="bar-col">
        <div class="bar" style="height:${heightPct}%;" title="${value} visitors"></div>
        <div class="bar-label">${slot}</div>
      </div>`;
  }).join("");
}

// ---- Bookings table ----
function renderTable(todaysBookings) {
  const body = document.getElementById("booking-table-body");
  if (todaysBookings.length === 0) {
    body.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No bookings yet today.</td></tr>`;
    return;
  }
  const sorted = [...todaysBookings].sort((a, b) =>
    (b.bookedAt || "").localeCompare(a.bookedAt || ""),
  );
  body.innerHTML = sorted
    .map(
      (b) => `
    <tr>
      <td>${b.monumentName}</td>
      <td>${b.popular ? "Popular" : "Hidden Gem"}</td>
      <td>${b.slot}</td>
      <td>${b.visitors}</td>
      <td><span class="badge ${b.status === "Confirmed" ? "badge-confirmed" : "badge-pending"}">${b.status}</span></td>
    </tr>
  `,
    )
    .join("");
}


function filterByMonumentType(todaysBookings, type) {
  if (type === "popular") return todaysBookings.filter((b) => b.popular);
  if (type === "hidden") return todaysBookings.filter((b) => !b.popular);
  return todaysBookings;
}


function renderCapacityList(todaysBookings) {
  const list = document.getElementById("capacity-list");
  list.innerHTML = MONUMENTS.map((m) => {
    const booked = todaysBookings
      .filter((b) => b.monumentId === m.id)
      .reduce((sum, b) => sum + (Number(b.visitors) || 0), 0);
    const pct = Math.min(Math.round((booked / m.capacity) * 100), 100);
    return `
      <div class="capacity-row">
        <div class="capacity-name">${m.name}</div>
        <div class="capacity-bar-bg"><div class="capacity-bar-fill" style="width:${pct}%;"></div></div>
        <div class="capacity-pct">${pct}%</div>
      </div>`;
  }).join("");
}


function refreshDashboard() {
  const bookings = getAllBookings();
  const stats = calculateDailyStats(bookings);
  renderOverviewCards(stats);
  renderChart(stats.todays, currentFilter);
  renderTable(stats.todays);
  renderCapacityList(stats.todays);
}

document.addEventListener("DOMContentLoaded", () => {
  refreshDashboard(); 

  if (window.firebaseListenBookings) {
    window.firebaseListenBookings((bookings) => {
      liveFirebaseBookings = bookings;
      refreshDashboard(); 
    });
  }

  document.getElementById("chart-filter").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    document
      .querySelectorAll("#chart-filter .chip")
      .forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    refreshDashboard();
  });
});
