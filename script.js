const form = document.querySelector("#offer");
const button = form.querySelector("button");
const status = form.querySelector(".form-status");
const error = form.querySelector(".form-error");
const liveSite = location.protocol === "https:" && location.hostname === "jnscashhomes.com";
let submissionId;

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (button.disabled) return;
  error.hidden = true;
  status.hidden = true;
  if (!liveSite) {
    status.textContent = "Preview complete. This test did not send or save your information.";
    status.hidden = false;
    status.focus();
    return;
  }

  form.setAttribute("aria-busy", "true");
  button.disabled = true;
  button.textContent = "Sending…";
  try {
    submissionId ??= crypto.randomUUID();
    const lead = Object.fromEntries(new FormData(form));
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, submissionId }),
    });
    if (response.status !== 204) throw new Error("Inquiry was not saved");
    submissionId = undefined;
    form.reset();
    form.querySelector(".fields").hidden = true;
    status.textContent = "We received your inquiry and will follow up by email.";
    status.hidden = false;
    status.focus();
  } catch {
    error.hidden = false;
  } finally {
    button.disabled = false;
    button.textContent = "Request a cash offer →";
    form.removeAttribute("aria-busy");
  }
});
