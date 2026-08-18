

function renderNavbar(activePage) {
  const links = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "monuments.html", label: "Monuments", key: "monuments" },
    { href: "map.html", label: "Map", key: "map" },
    { href: "hidden-gems.html", label: "Hidden Gems", key: "hidden-gems" },
    { href: "reviews.html", label: "Reviews", key: "reviews" },
    { href: "guide.html", label: "Book a Guide", key: "guide" },
  ];

  const linksHtml = links
    .map(
      (l) =>
        `<a href="${l.href}" class="${activePage === l.key ? "active" : ""}">${l.label}</a>`,
    )
    .join("");

  const html = `
    <nav class="navbar">
      <a href="index.html" class="nav-brand">
        <div class="nav-logo">H</div>
        <div class="nav-title">Heritage <span>India</span></div>
      </a>
      <div class="nav-links">${linksHtml}</div>
      <div class="nav-actions">
        <a href="admin.html" class="btn btn-outline btn-sm">Admin Dashboard</a>
        <a href="guide.html" class="btn btn-primary btn-sm">Book a Guide</a>
      </div>
    </nav>`;

  const slot = document.getElementById("navbar-slot");
  if (slot) slot.outerHTML = html;
}

function renderFooter() {
  const html = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <h3>Heritage India</h3>
          <p>A living map of India's monuments — from the world-famous to the beautifully unknown. Plan your visit, book a guide, and travel with respect for what's being preserved.</p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">X</a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="monuments.html">Popular Monuments</a>
          <a href="hidden-gems.html">Hidden Gems</a>
          <a href="map.html">Map &amp; Gallery</a>
          <a href="reviews.html">Reviews</a>
        </div>
        <div>
          <h4>Plan</h4>
          <a href="guide.html">Book a Guide</a>
          <a href="booking.html">Book a Slot</a>
          <a href="admin.html">Admin Dashboard</a>
        </div>
        <div>
          <h4>Stay Updated</h4>
          <form class="newsletter-form" onsubmit="event.preventDefault(); alert('Thanks for subscribing!'); this.reset();">
            <input type="email" placeholder="Your email" required />
            <button class="btn btn-primary btn-sm" type="submit">Join</button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; 2026 Heritage Sites of India. Built to celebrate and protect India's monuments.
      </div>
    </footer>`;

  const slot = document.getElementById("footer-slot");
  if (slot) slot.outerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "";
  renderNavbar(page);
  renderFooter();
});
