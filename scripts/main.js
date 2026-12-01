import { validateTripForm } from "./validation.js";
import { renderTrips, renderTripHeader } from "./render.js";
import { REQUIRED_FIELDS } from "./constants.js";

const form = document.querySelector(".add-trip-form");
const error_block = document.querySelector(".form-error-message");
const trips = [];
const tripListEl = document.querySelector(".current-trip-trips");
const tripName = document.querySelector(".current-trip-title");
const journeySelect = document.querySelector("#tripId");
const tripsCount = document.querySelector(".current-trip-count");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawData = Object.fromEntries(new FormData(form));
  console.log(rawData);
  error_block.textContent = "";
  form.querySelectorAll(".form-error-border").forEach((el) => {
    el.classList.remove("form-error-border");
  });

  if (!validateTripForm(REQUIRED_FIELDS, error_block, form, rawData)) {
    return;
  }

  trips.push(rawData);
  renderTrips(trips, tripListEl);
  renderTripHeader(trips, tripName, journeySelect, tripsCount);
  form.reset();
});

function clearFieldError(event) {
  const target = event.target;

  if (target.name === "transport") {
    form.querySelectorAll(".transport-option.form-error-border").forEach((label) => {
      label.classList.remove("form-error-border");
    });
  } else {
    target.classList.remove("form-error-border");
  }

  if (form.querySelectorAll(".form-error-border").length === 0) {
    error_block.textContent = "";
  }
}

form.addEventListener("input", clearFieldError);
form.addEventListener("change", clearFieldError);
