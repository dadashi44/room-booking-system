// Список аудиторий и поиск свободных по дате и времени.

const dateInput = document.getElementById("date");
const startInput = document.getElementById("start");
const endInput = document.getElementById("end");
const roomList = document.getElementById("room-list");
const searchMessage = document.getElementById("search-message");

// Значения по умолчанию: сегодня (по местному времени), 10:00–11:30.
const today = new Date();
dateInput.value = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");
startInput.value = "10:00";
endInput.value = "11:30";

// Выбранный интервал времени.
App.getSlot = function () {
  return { date: dateInput.value, start: startInput.value, end: endInput.value };
};

function showMessage(text, isError) {
  searchMessage.textContent = text;
  searchMessage.classList.toggle("error", Boolean(isError));
}

function roomItem(room) {
  const li = document.createElement("li");
  li.className = "room";

  const info = document.createElement("div");
  info.innerHTML =
    `<div class="room-name">Аудитория ${room.id}</div>` +
    `<div class="room-meta">Корпус ${room.building} · ${room.capacity} мест</div>`;

  const button = document.createElement("button");
  button.textContent = "Забронировать";
  button.disabled = !App.onBook;
  button.addEventListener("click", () => App.onBook(room));

  li.append(info, button);
  return li;
}

App.renderRooms = function () {
  const { date, start, end } = App.getSlot();
  roomList.innerHTML = "";

  if (!date || !start || !end) {
    showMessage("Выберите дату и время.");
    return;
  }
  if (start >= end) {
    showMessage("Время окончания должно быть позже времени начала.", true);
    return;
  }

  const rooms = ROOMS.filter((room) => App.filters.every((filter) => filter(room))).filter(
    (room) => isRoomFree(room.id, date, start, end)
  );

  if (rooms.length === 0) {
    showMessage("Свободных аудиторий на это время нет.");
    return;
  }

  showMessage(`Свободно аудиторий: ${rooms.length}`);
  rooms.forEach((room) => roomList.append(roomItem(room)));
};

[dateInput, startInput, endInput].forEach((input) =>
  input.addEventListener("change", () => App.renderRooms())
);

// Первый вывод — после загрузки всех модулей.
window.addEventListener("load", () => App.refresh());
