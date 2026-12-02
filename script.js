const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const form = document.querySelector("#contact-form");
const fields = form.querySelector(".form-fields");
const success = form.querySelector(".success");

const submit = form.querySelector('button[type="submit"]');
const error = form.querySelector(".submission-error");
let submissionId;
const params = new URLSearchParams(location.search);
const paidMetaCampaign = params.get('utm_source') === 'meta'
  && params.get('utm_medium') === 'paid_social'
  && params.get('utm_campaign') === 'jns_akron_cash_offer'
  ? 'jns_akron_cash_offer'
  : undefined;

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = true;
  form.setAttribute("aria-busy", "true");
  error.hidden = true;
  try {
    submissionId ??= crypto.randomUUID();
    const input = Object.fromEntries(new FormData(form));
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, submissionId, campaign: paidMetaCampaign }),
    });
    if (!response.ok) throw new Error("Submission failed");
    submissionId = undefined;
    fields.hidden = true;
    success.hidden = false;
    success.focus();
  } catch {
    error.hidden = false;
  } finally {
    submit.disabled = false;
    form.removeAttribute("aria-busy");
  }
});

form.querySelector(".reset-form").addEventListener("click", () => {
  form.reset();
  fields.hidden = false;
  success.hidden = true;
  form.elements.firstName.focus();
});

document.querySelector("#year").textContent = new Date().getFullYear();
