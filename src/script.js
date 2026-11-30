// Общие данные и функции приложения.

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
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

// Экранирование текста, введённого пользователем, перед вставкой в HTML.
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Пересекаются ли два интервала времени в один день.
// Время в формате "HH:MM", поэтому строки можно сравнивать напрямую.
// Бронирования встык (10:00–11:00 и 11:00–12:00) не пересекаются.
function overlaps(startA, endA, startB, endB) {
  return startA < endB && startB < endA;
}

// Свободна ли аудитория в указанный интервал.
function isRoomFree(roomId, date, start, end) {
  return !loadBookings().some(
    (b) => b.roomId === roomId && b.date === date && overlaps(start, end, b.start, b.end)
  );
}

// Общий объект, через который модули приложения связаны друг с другом.
const App = {
  filters: [], // функции room => true/false, добавляются модулем фильтров
  onBook: null, // обработчик кнопки «Забронировать», задаётся модулем бронирования
  listeners: [], // функции, которые вызываются при изменении бронирований
  renderRooms() {},
  refresh() {
    App.renderRooms();
    App.listeners.forEach((listener) => listener());
  },
};
