import {
  cardDateNormalizer,
  timeNormalizer,
  duration,
  transportNormalize,
  formatTripNumber,
} from "./formatters.js";

function createSingleTripItem(trip, index = 0) {
  const li = document.createElement("li");
  const card = createSingleTripCard(trip, index);
  li.append(card);
  return li;
}

function createSingleTripCard(trip, index = 0) {
  const card = document.createElement("div");
  card.className = "trip__single-trip";
  card.dataset.tripId = trip.tripId;

  //Номер поездки
  const numberEl = document.createElement("span");
  numberEl.className = "single-trip_number";
  numberEl.textContent = formatTripNumber(index);

  //Блок с данными
  const dataEl = document.createElement("div");
  dataEl.className = "single-trip__data";

  //Строка 1
  const firstRow = document.createElement("div");
  firstRow.className = "data__string";

  const dateEl = document.createElement("span");
  dateEl.className = "data__date";
  dateEl.textContent = cardDateNormalizer(trip.departureDate);

  const dot1 = document.createElement("span");
  dot1.style.margin = "0 12px";
  dot1.textContent = "•";

  const transportEl = document.createElement("span");
  transportEl.className = "data__transport";
  transportEl.textContent = transportNormalize(trip.transport);

  firstRow.append(dateEl, dot1, transportEl);

  //Строка 2
  const secondRow = document.createElement("div");
  secondRow.className = "data__string";

  const departureCityEl = document.createElement("span");
  departureCityEl.className = "data__city-departure";
  departureCityEl.textContent = trip.departureCity;

  const arrowEl = document.createElement("span");
  arrowEl.style.margin = "0 12px";
  arrowEl.textContent = "➜";

  const arrivalCityEl = document.createElement("span");
  arrivalCityEl.className = "data__city-arrival";
  arrivalCityEl.textContent = trip.arrivalCity;

  secondRow.append(departureCityEl, arrowEl, arrivalCityEl);

  //Строка 3
  const thirdRow = document.createElement("div");
  thirdRow.className = "data__string";
  thirdRow.style.color = "#69776f";

  const departureTimeEl = document.createElement("span");
  departureTimeEl.className = "data__time-departure";
  departureTimeEl.textContent = timeNormalizer(trip.departureTime);

  const dashEl = document.createElement("span");
  dashEl.textContent = " — ";

  const arrivalTimeEl = document.createElement("span");
  arrivalTimeEl.className = "data__time-arrival";
  arrivalTimeEl.textContent = timeNormalizer(trip.arrivalTime);

  const dot2 = document.createElement("span");
  dot2.style.margin = "0 12px";
  dot2.textContent = "•";

  const durationEl = document.createElement("span");
  durationEl.className = "data__duration";
  durationEl.textContent = duration(
    trip.departureDate,
    trip.departureTime,
    trip.arrivalDate,
    trip.arrivalTime
  );

  thirdRow.append(departureTimeEl, dashEl, arrivalTimeEl, dot2, durationEl);

  dataEl.append(firstRow, secondRow, thirdRow);
  card.append(numberEl, dataEl);

  return card;
}

export function renderTrips(tripsList, containerEl) {
  if (!containerEl) return;

  containerEl.replaceChildren();
  tripsList.forEach((trip, index) => {
    containerEl.append(createSingleTripItem(trip, index));
  });
}

export function renderTripHeader(trips, tripNameEl, journeySelectEl, tripsCountEl) {
  renderTripTitle(tripNameEl, journeySelectEl);
  renderTripCount(trips, tripsCountEl);
}

function renderTripCount(trips, tripsCountEl) {
  if (!tripsCountEl) return;

  if (!trips.length) {
    tripsCountEl.textContent = "0 trips";
    return;
  }

  tripsCountEl.textContent = trips.length === 1 ? "1 trip" : `${trips.length} trips`;
}

function renderTripTitle(tripNameEl, journeySelectEl) {
  if (!tripNameEl || !journeySelectEl) return;
  tripNameEl.textContent = journeySelectEl.options[journeySelectEl.selectedIndex].textContent;
}
