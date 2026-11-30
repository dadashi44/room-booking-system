// Список бронирований с возможностью отмены.

const myBookingsBox = document.getElementById("my-bookings");

function cancelBooking(id) {
  saveBookings(loadBookings().filter((b) => b.id !== id));
  App.refresh();
}

function renderBookings() {
  const bookings = loadBookings().sort((a, b) =>
    (a.date + a.start).localeCompare(b.date + b.start)
  );

  myBookingsBox.innerHTML = "<h2>Мои бронирования</h2>";

  if (bookings.length === 0) {
    myBookingsBox.insertAdjacentHTML("beforeend", '<p class="message">Бронирований пока нет.</p>');
    return;
  }

  const list = document.createElement("ul");
  list.className = "booking-list";

  bookings.forEach((b) => {
    const li = document.createElement("li");
    li.className = "booking";

    const info = document.createElement("div");
    info.innerHTML =
      `<div class="room-name">Аудитория ${escapeHtml(b.roomId)}</div>` +
      `<div class="room-meta">${escapeHtml(b.date)}, ${escapeHtml(b.start)}–${escapeHtml(b.end)} · ` +
      `${escapeHtml(b.name)}${b.group ? ", " + escapeHtml(b.group) : ""} · ${escapeHtml(b.purpose)}</div>`;

    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = "Отменить";
    button.addEventListener("click", () => cancelBooking(b.id));

    li.append(info, button);
    list.append(li);
  });

  myBookingsBox.append(list);
}

App.listeners.push(renderBookings);
