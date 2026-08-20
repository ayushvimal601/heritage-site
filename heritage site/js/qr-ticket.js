function generateBookingCode(bookingId) {
  const raw = bookingId.replace(/[^0-9]/g, "");
  const short = raw.slice(-6);
  return "HTG-" + short;
}

function openTicketModal(booking, code) {
  document.getElementById("m-code").textContent = code;
  document.getElementById("m-monument").textContent = booking.monumentName;
  document.getElementById("m-location").textContent = monument.location;
  document.getElementById("m-date").textContent = booking.date;
  document.getElementById("m-slot").textContent = booking.slot;
  document.getElementById("m-visitors").textContent = booking.visitors;

  const qrBox = document.getElementById("qr-modal-box");
  qrBox.innerHTML = "";

  const qrPayload = JSON.stringify({
    code,
    monument: booking.monumentName,
    date: booking.date,
    slot: booking.slot,
    visitors: booking.visitors,
  });

  new QRCode(qrBox, {
    text: qrPayload,
    width: 180,
    height: 180,
    colorDark: "#8A3A26",
    colorLight: "#FFFBF5",
    correctLevel: QRCode.CorrectLevel.M,
  });

  const downloadBtn = document.getElementById("qr-download-btn");
  downloadBtn.onclick = () => {
    setTimeout(() => {
      const canvas = qrBox.querySelector("canvas");
      const img = qrBox.querySelector("img");
      const link = document.createElement("a");
      link.download = code + "-ticket.png";
      link.href = canvas ? canvas.toDataURL("image/png") : img.src;
      link.click();
    }, 100);
  };

  const modal = document.getElementById("qr-modal");
  modal.classList.add("active");
}

document.addEventListener("DOMContentLoaded", () => {
  // exact booking data seedha event se milega, guessing nahi
  document.addEventListener("booking:confirmed", (e) => {
    const booking = e.detail;
    const code = generateBookingCode(booking.id);
    openTicketModal(booking, code);
  });

  const modal = document.getElementById("qr-modal");
  document.getElementById("qr-modal-close").addEventListener("click", () => {
    modal.classList.remove("active");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });
});
