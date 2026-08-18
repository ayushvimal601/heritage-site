

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import {
  getAnalytics,
  logEvent,
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-analytics.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAEh-EmjlC-THC8-mrBpJpZWuoRbEk9ExM",
  authDomain: "heritage-india-1.firebaseapp.com",
  projectId: "heritage-india-1",
  storageBucket: "heritage-india-1.firebasestorage.app",
  messagingSenderId: "772508751406",
  appId: "1:772508751406:web:33e20e25b8a89e4799b1bf",
  measurementId: "G-LHTP5HSMLD",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// ---- Analytics: log a custom event ----
window.firebaseLogEvent = (name, params) => {
  try {
    logEvent(analytics, name, params || {});
  } catch (err) {
    console.error("Firebase analytics log failed:", err);
  }
};

// ---- Firestore: save a confirmed booking ----
window.firebaseAddBooking = async (booking) => {
  try {
    await addDoc(collection(db, "bookings"), booking);
    window.firebaseLogEvent("booking_confirmed", {
      monument: booking.monumentName,
      visitors: booking.visitors,
      slot: booking.slot,
    });
  } catch (err) {
    console.error("Firebase booking save failed:", err);
  }
};

// ---- Firestore: save a guide request ----
window.firebaseAddGuideRequest = async (request) => {
  try {
    await addDoc(collection(db, "guideRequests"), request);
    window.firebaseLogEvent("guide_requested", {
      monument: request.monumentName,
    });
  } catch (err) {
    console.error("Firebase guide request save failed:", err);
  }
};

// ---- Firestore: live-listen to all bookings (used by admin.html) ----
window.firebaseListenBookings = (callback) => {
  const ref = collection(db, "bookings");
  return onSnapshot(ref, (snapshot) => {
    const bookings = [];
    snapshot.forEach((docSnap) =>
      bookings.push({ id: docSnap.id, ...docSnap.data() }),
    );
    callback(bookings);
  });
};

// ---- Firestore: live-listen to all guide requests (used by admin.html) ----
window.firebaseListenGuideRequests = (callback) => {
  const ref = collection(db, "guideRequests");
  return onSnapshot(ref, (snapshot) => {
    const requests = [];
    snapshot.forEach((docSnap) =>
      requests.push({ id: docSnap.id, ...docSnap.data() }),
    );
    callback(requests);
  });
};

// log a page_view event with the current page name, on every page that includes this file
window.firebaseLogEvent("page_view", {
  page: document.body.dataset.page || document.title,
});
