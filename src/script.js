// Справочник аудиторий.
const ROOMS = [
  { id: "A-101", building: "A", capacity: 30 },
  { id: "A-204", building: "A", capacity: 60 },
  { id: "B-110", building: "B", capacity: 20 },
  { id: "B-305", building: "B", capacity: 120 },
  { id: "C-012", building: "C", capacity: 25 },
];

// Бронирования хранятся в localStorage.
const STORAGE_KEY = "bookings";

function loadBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}
