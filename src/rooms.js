// Список аудиторий.

const roomList = document.getElementById("room-list");
const searchMessage = document.getElementById("search-message");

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
  roomList.innerHTML = "";
  const rooms = ROOMS.filter((room) => App.filters.every((filter) => filter(room)));
  showMessage(`Аудиторий: ${rooms.length}`);
  rooms.forEach((room) => roomList.append(roomItem(room)));
};

// Первый вывод — после загрузки всех модулей.
window.addEventListener("load", () => App.refresh());
