
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("reviews-track");
  const cardHtml = (r) => `
    <div class="review-card">
      <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
      <p class="review-quote">"${r.quote}"</p>
      <div class="review-footer">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-monument">on ${r.monument}</div>
        </div>
      </div>
    </div>`;

  const html = REVIEWS.map(cardHtml).join("");
  track.innerHTML = html + html; // duplicate for seamless loop
});
// ============ Background Slideshow (auto-changing) ============
const REVIEW_BG_IMAGES = [
  "image/reviews-bg1.png",
  "image/reviews-bg2.png",
  "image/reviews-bg3.png",
  "image/reviews-bg4.png",
  "image/reviews-bg5.png",
  "image/reviews-bg6.png"
];

function startReviewBgSlideshow(){
  const layerA = document.getElementById("bg-layer-a");
  const layerB = document.getElementById("bg-layer-b");
  if (!layerA || !layerB) return;

  let index = 0;
  let showingA = true;

  layerA.style.backgroundImage = `url('${REVIEW_BG_IMAGES[0]}')`;

  setInterval(() => {
    index = (index + 1) % REVIEW_BG_IMAGES.length;
    const nextImg = REVIEW_BG_IMAGES[index];
    const incoming = showingA ? layerB : layerA;
    const outgoing = showingA ? layerA : layerB;

    incoming.style.backgroundImage = `url('${nextImg}')`;
    incoming.classList.add("active");
    outgoing.classList.remove("active");
    showingA = !showingA;
  }, 5000); 
}

document.addEventListener("DOMContentLoaded", startReviewBgSlideshow);