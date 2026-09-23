// Join form: this is a static demo with no backend, so instead of submitting
// we confirm the sign-up in a live region and clear the form.
(function () {
  "use strict";

  const form = document.querySelector(".join-form");
  const status = form.querySelector(".join-form__status");

  // The browser runs required/email validation before "submit" fires.
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = String(new FormData(form).get("name") ?? "").trim();
    status.textContent = name
      ? `Thanks, ${name}! You're on the list.`
      : "Thanks! You're on the list.";

    form.reset();
  });
})();
