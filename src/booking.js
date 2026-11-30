// Форма бронирования аудитории и проверка пересечения бронирований.

const panel = document.getElementById("booking-panel");

function closeForm() {
  panel.hidden = true;
  panel.innerHTML = "";
}

App.onBook = function (room) {
  const { date, start, end } = App.getSlot();

  panel.hidden = false;
  panel.innerHTML = `
    <h2>Бронирование аудитории ${room.id}</h2>
    <p class="message">${date}, ${start}–${end}</p>
    <form id="booking-form">
      <label>Имя
        <input name="name" placeholder="Иван Иванов">
      </label>
      <label>Группа
        <input name="group" placeholder="ПИ-23">
      </label>
      <label>Цель
        <input name="purpose" placeholder="Консультация по курсовой">
      </label>
      <p id="booking-error" class="message error"></p>
      <div class="actions">
        <button type="submit">Подтвердить</button>
        <button type="button" class="secondary" id="booking-cancel">Отмена</button>
      </div>
    </form>
  `;

  document.getElementById("booking-cancel").addEventListener("click", closeForm);

  document.getElementById("booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const group = form.group.value.trim();
    const purpose = form.purpose.value.trim();
    const error = document.getElementById("booking-error");

    if (!name || !purpose) {
      error.textContent = "Укажите имя и цель бронирования.";
      return;
    }

    // Проверка пересечения: аудиторию могли занять, пока форма была открыта.
    if (!isRoomFree(room.id, date, start, end)) {
      error.textContent = "Аудитория уже занята на это время. Выберите другое время.";
      return;
    }

    const bookings = loadBookings();
    bookings.push({ id: Date.now(), roomId: room.id, date, start, end, name, group, purpose });
    saveBookings(bookings);

    closeForm();
    App.refresh();
  });
};
