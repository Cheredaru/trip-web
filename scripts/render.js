import {
  cardDateNormalizer,
  timeNormalizer,
  duration,
  transportNormalize,
  formatTripNumber,
  fullDateConstructor,
  getDateParts,
  helperNightsCount,
} from "./formatters.js";

function createSingleTripItem(trip, index = 0) {
  const li = document.createElement("li");
  const card = createSingleTripCard(trip, index);
  li.append(card);
  return li;
}

function createSingleTripCard(trip, index = 0) {
  const card = document.createElement("div");
  card.className = "trip-single-trip";
  card.dataset.tripId = trip.tripId;

  //Номер поездки
  const numberEl = document.createElement("span");
  numberEl.className = "single-trip-number";
  numberEl.textContent = formatTripNumber(index);

  //Блок с данными
  const dataEl = document.createElement("div");
  dataEl.className = "single-trip-data";

  //Строка 1
  const firstRow = document.createElement("div");
  firstRow.className = "data-string";

  const dateEl = document.createElement("span");
  dateEl.className = "data-date";
  dateEl.textContent = cardDateNormalizer(trip.departureDate);

  const dot1 = document.createElement("span");
  dot1.style.margin = "0 12px";
  dot1.textContent = "•";

  const transportEl = document.createElement("span");
  transportEl.className = "data-transport";
  transportEl.textContent = transportNormalize(trip.transport);

  firstRow.append(dateEl, dot1, transportEl);

  //Строка 2
  const secondRow = document.createElement("div");
  secondRow.className = "data-string";

  const departureCityEl = document.createElement("span");
  departureCityEl.className = "data-city-departure";
  departureCityEl.textContent = trip.departureCity;

  const arrowEl = document.createElement("span");
  arrowEl.style.margin = "0 12px";
  arrowEl.textContent = "➜";

  const arrivalCityEl = document.createElement("span");
  arrivalCityEl.className = "data-city-arrival";
  arrivalCityEl.textContent = trip.arrivalCity;

  secondRow.append(departureCityEl, arrowEl, arrivalCityEl);

  //Строка 3
  const thirdRow = document.createElement("div");
  thirdRow.className = "data-string";
  thirdRow.style.color = "#69776f";

  const departureTimeEl = document.createElement("span");
  departureTimeEl.className = "data-time-departure";
  departureTimeEl.textContent = timeNormalizer(trip.departureTime);

  const dashEl = document.createElement("span");
  dashEl.textContent = " — ";

  const arrivalTimeEl = document.createElement("span");
  arrivalTimeEl.className = "data-time-arrival";
  arrivalTimeEl.textContent = timeNormalizer(trip.arrivalTime);

  const dot2 = document.createElement("span");
  dot2.style.margin = "0 12px";
  dot2.textContent = "•";

  const durationEl = document.createElement("span");
  durationEl.className = "data-duration";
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
    if (index > 0) {
      containerEl.append(
        createTripDivider(
          helperNightsCount(tripsList[index - 1], tripsList[index]),
          trip.departureCity
        )
      );
    }
    containerEl.append(createSingleTripItem(trip, index));
  });
}

export function renderTripHeader(trips, tripNameEl, journeySelectEl, tripsCountEl, tripDateEl) {
  renderTripTitle(tripNameEl, journeySelectEl);
  renderTripCount(trips, tripsCountEl);
  renderTripDates(trips, tripDateEl);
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
  if (journeySelectEl.selectedIndex < 1) {
    tripNameEl.textContent = "Путешествие";
    return;
  }
  tripNameEl.textContent = journeySelectEl.options[journeySelectEl.selectedIndex].textContent;
}

function renderTripDates(trips, tripDateEl) {
  if (!tripDateEl) return;
  const bounds = getTripDateBounds(trips);
  const options = { day: "numeric", month: "long" };
  if (!bounds) {
    tripDateEl.textContent = "Даты поездки";
    return;
  }

  const minDate = bounds.minDate;
  const maxDate = bounds.maxDate;
  const normalMinDate = getDateParts(minDate, options);
  const normalMaxDate = getDateParts(maxDate, options);

  if (normalMinDate.month === normalMaxDate.month && normalMinDate.day === normalMaxDate.day) {
    tripDateEl.textContent = `${normalMinDate.day} ${normalMinDate.month}`;
  } else if (normalMinDate.month === normalMaxDate.month) {
    tripDateEl.textContent = `${normalMinDate.day}-${normalMaxDate.day} ${normalMinDate.month}`;
  } else {
    tripDateEl.textContent = `${normalMinDate.day} ${normalMinDate.month}-${normalMaxDate.day} ${normalMaxDate.month}`;
  }
}

function getTripDateBounds(trips) {
  if (!Array.isArray(trips) || trips.length === 0) {
    return null;
  }
  let minDate = fullDateConstructor(trips[0].departureDate, trips[0].departureTime);
  let maxDate = fullDateConstructor(trips[0].arrivalDate, trips[0].arrivalTime);

  for (let i = 1; i < trips.length; i++) {
    const departureDate = fullDateConstructor(trips[i].departureDate, trips[i].departureTime);
    const arrivalDate = fullDateConstructor(trips[i].arrivalDate, trips[i].arrivalTime);
    if (departureDate.getTime() < minDate.getTime()) {
      minDate = departureDate;
    }
    if (arrivalDate.getTime() > maxDate.getTime()) {
      maxDate = arrivalDate;
    }
  }
  return { minDate, maxDate };
}

function createTripDivider(nights, dCity) {
  const dividerEl = document.createElement("div");
  dividerEl.style.borderLeft = "1px solid #B5C8B7";
  dividerEl.style.minHeight = "25px";
  dividerEl.style.marginLeft = "30px";
  dividerEl.style.paddingLeft = "30px";
  if (nights > 0) {
    const dividerTextEl = document.createElement("span");
    dividerTextEl.style.fontSize = "11px";
    dividerTextEl.style.color = "#69776F";
    dividerEl.append(dividerTextEl);
    if (nights === 1) dividerTextEl.textContent = `1 ночь в ${dCity}`;
    else if (nights > 1 && nights < 5) dividerTextEl.textContent = `${nights} ночи в ${dCity}`;
    else dividerTextEl.textContent = `${nights} ночей в ${dCity}`;
  }
  return dividerEl;
}
