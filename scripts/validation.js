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
          radio.labels?.[0]?.classList.add("form__error-border");
        });
        return;
      }
      formEl.querySelector(`[name="${field}"]`)?.classList.add("form__error-border");
    });
    return false;
  }
  return true;
}
