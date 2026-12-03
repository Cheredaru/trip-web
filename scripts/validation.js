import { fullDateConstructor } from "./formatters.js";

function isDataNull(req_fields, data) {
  return req_fields.filter((field) => String(data[field] ?? "").trim() === "");
}

export function validateTripForm(req_fields, err_block, formEl, data) {
  const emptyFields = isDataNull(req_fields, data);
  if (emptyFields.length) {
    err_block.textContent = "Заполнены не все поля!";
    emptyFields.forEach((field) => {
      if (field === "transport") {
        formEl.querySelectorAll('[name="transport"]').forEach((radio) => {
          radio.labels?.[0]?.classList.add("form-error-border");
        });
        return;
      }
      formEl.querySelector(`[name="${field}"]`)?.classList.add("form-error-border");
    });
    return false;
  }

  const departure = fullDateConstructor(data.departureDate, data.departureTime);
  const arrival = fullDateConstructor(data.arrivalDate, data.arrivalTime);

  if (Number.isNaN(departure.getTime()) || Number.isNaN(arrival.getTime())) {
    err_block.textContent = "Проверьте корректность даты и времени";
    markErrDataFields(formEl);
    return false;
  }
  if (arrival.getTime() < departure.getTime()) {
    err_block.textContent = "Дата и время прибытия не могут быть раньше отправления";
    markErrDataFields(formEl);
    return false;
  }
  return true;
}

function markErrDataFields(formEl) {
  formEl.querySelector('[name="arrivalDate"]')?.classList.add("form-error-border");
  formEl.querySelector('[name="departureDate"]')?.classList.add("form-error-border");
  formEl.querySelector('[name="arrivalTime"]')?.classList.add("form-error-border");
  formEl.querySelector('[name="departureTime"]')?.classList.add("form-error-border");
}
