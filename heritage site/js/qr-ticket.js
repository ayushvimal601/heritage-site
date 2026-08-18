function generateBookingCode(bookingId) {
  const raw = bookingId.replace(/[^0-9]/g, "");
  const short = raw.slice(-6);
  return "HTG-" + short;
}

function renderBookingCodeAndQR(booking) {
  const code = generateBookingCode(booking.id);

  
  let codeRow = document.getElementById("t-code-row");
  if (!codeRow) {
    codeRow = document.createElement("div");
    codeRow.className = "ticket-row";
    codeRow.id = "t-code-row";
    codeRow.innerHTML = `<span>Booking Code</span><strong id="t-code"></strong>`;
    document.getElementById("ticket").appendChild(codeRow);
  }
  document.getElementById("t-code").textContent = code;

  
  let qrBox = document.getElementById("qr-box");
  if (!qrBox) {
    qrBox = document.createElement("div");
    qrBox.id = "qr-box";
    qrBox.style.display = "flex";
    qrBox.style.justifyContent = "center";
    qrBox.style.marginTop = "18px";
    document.getElementById("ticket").appendChild(qrBox);
  }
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
    width: 150,
    height: 150,
    colorDark: "#8A3A26",
    colorLight: "#FFFBF5",
    correctLevel: QRCode.CorrectLevel.M,
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const confirmBtn = document.getElementById("confirm-btn");
  if (!confirmBtn) return; // not on the booking page

  confirmBtn.addEventListener("click", () => {
    
    setTimeout(() => {
      const bookings = getBookings(); // reuses the function already defined in booking.js
      const last = bookings[bookings.length - 1];
      if (last) renderBookingCodeAndQR(last);
    }, 0);
  });
});
