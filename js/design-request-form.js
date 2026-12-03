// Builds a pre-filled mailto: link from the custom design request form so the
// page works with zero backend/account setup. Swap this out for a real form
// handler (e.g. Netlify Forms or Formspree) once the site is hosted.
(function () {
  var form = document.getElementById("design-request-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var projectType = form["project-type"].value;
    var details = form.details.value.trim();
    var budget = form.budget.value.trim();

    var subject = "Custom Design Request: " + name;
    var body =
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Project Type: " + projectType + "\n" +
      "Budget: " + (budget || "Not specified") + "\n\n" +
      "Details:\n" + details;

    var mailto =
      "mailto:yeyoesparza23@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = mailto;
  });
})();
