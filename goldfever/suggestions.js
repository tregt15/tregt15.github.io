// The suggestions form: sends it with fetch (JSON) so the thank-you shows on the same page. With script off, the
// browser posts the form the normal way and Web3Forms sends the visitor back to this page's #thanks.
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("suggestion-form");
  if (!form) return;
  var card = form.parentNode;
  var thanks = document.getElementById("thanks");
  var error = document.getElementById("suggestion-error");
  var topic = document.getElementById("sg-topic");
  var subject = form.elements["subject"];
  var button = form.querySelector("button[type=submit]");
  var sending = false;

  var setSubject = function () {
    if (subject && topic) subject.value = "Gold Fever suggestion: " + topic.value;
  };
  if (topic) topic.addEventListener("change", setSubject);
  setSubject();

  var showThanks = function () {
    card.classList.add("is-sent");
    if (thanks) thanks.focus();
  };

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (sending) return;
    if (form.elements["botcheck"] && form.elements["botcheck"].checked) { showThanks(); return; }
    if (!window.fetch) { form.submit(); return; }
    setSubject();
    var data = {};
    Array.prototype.forEach.call(form.elements, function (field) {
      if (field.name && field.name !== "redirect" && field.name !== "botcheck" && field.type !== "submit") data[field.name] = field.value;
    });
    sending = true;
    if (button) button.disabled = true;
    if (error) error.hidden = true;
    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    }).then(function (response) {
      return response.text().then(function (text) {
        var body = null;
        try { body = JSON.parse(text); } catch (e) { body = null; }
        return { ok: response.ok, body: body };
      });
    }).then(function (result) {
      if (result.ok && result.body && result.body.success) { showThanks(); return; }
      throw new Error("not sent");
    }).catch(function () {
      if (error) error.hidden = false;
    }).then(function () {
      sending = false;
      if (button) button.disabled = false;
    });
  });
});
