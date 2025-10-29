// validation.js – Validação de formulários
export function validateContactForm(formData = {}) {
  const errors = {};
  const name = (formData.name || "").trim();
  const email = (formData.email || "").trim();
  const message = (formData.message || "").trim();

  if (name.length < 3) errors.name = "Informe seu nome (mínimo 3 caracteres).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Informe um e-mail válido.";
  if (message.length < 10) errors.message = "Mensagem muito curta (mínimo 10 caracteres).";

  return errors;
}

export function showFormErrors(formEl, errors = {}) {
  if (!(formEl instanceof HTMLFormElement)) return;

  clearFormErrors(formEl);

  for (const [key,message] of Object.entries(errors)) {
    const field = formEl.querySelector(`[name="${key}"]`);
    if (!field) continue;

    const errorId = `${key}-error`;
    const msgEl = document.createElement("small");
    msgEl.className = "field-error";
    msgEl.id = errorId;
    msgEl.setAttribute("role","alert");
    msgEl.innerText = message;

    field.classList.add("invalid");
    field.setAttribute("aria-invalid","true");
    field.setAttribute("aria-describedby", errorId);
    field.insertAdjacentElement("afterend", msgEl);
  }

  const firstError = formEl.querySelector(".invalid");
  if (firstError) firstError.focus();
}

export function clearFormErrors(formEl) {
  if (!(formEl instanceof HTMLFormElement)) return;
  formEl.querySelectorAll(".field-error").forEach(el => el.remove());
  formEl.querySelectorAll(".invalid").forEach(el => {
    el.classList.remove("invalid");
    el.removeAttribute("aria-invalid");
    el.removeAttribute("aria-describedby");
  });
}

export function enableLiveValidation(formEl, validatorFn) {
  if (!(formEl instanceof HTMLFormElement)) return;
  formEl.addEventListener("input", () => {
    const errors = validatorFn(Object.fromEntries(new FormData(formEl).entries()));
    clearFormErrors(formEl);
    if (Object.keys(errors).length) showFormErrors(formEl, errors);
  });
}

