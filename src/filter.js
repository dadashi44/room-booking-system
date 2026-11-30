// Фильтр аудиторий по корпусу и вместимости.

const filtersBox = document.getElementById("filters");

const buildings = [...new Set(ROOMS.map((room) => room.building))].sort();

filtersBox.innerHTML = `
  <label>Корпус
    <select id="filter-building">
      <option value="">Все</option>
      ${buildings.map((b) => `<option value="${b}">${b}</option>`).join("")}
    </select>
  </label>
  <label>Мест не меньше
    <input type="number" id="filter-capacity" min="0" step="5" placeholder="0">
  </label>
`;

const buildingSelect = document.getElementById("filter-building");
const capacityInput = document.getElementById("filter-capacity");

App.filters.push((room) => !buildingSelect.value || room.building === buildingSelect.value);
App.filters.push((room) => room.capacity >= (Number(capacityInput.value) || 0));

buildingSelect.addEventListener("change", () => App.renderRooms());
capacityInput.addEventListener("input", () => App.renderRooms());
