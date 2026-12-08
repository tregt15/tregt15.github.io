// Mobile menu, the Gold Fever dropdown and the footer year. No libraries.
document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector(".site-header");
  var button = document.querySelector(".menu-btn");
  if (header && button) {
    button.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  // The Gold Fever dropdown: opens on mouse hover, on keyboard focus and on a tap of the chevron. Escape or a click elsewhere closes it.
  document.documentElement.classList.add("js");
  var dropdowns = document.querySelectorAll(".has-dropdown");
  var canHover = function () { return window.matchMedia("(hover: hover) and (min-width: 901px)").matches; };
  var setOpen = function (item, open) {
    item.classList.toggle("open", open);
    var toggle = item.querySelector(".nav-toggle");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  var keyboardFocus = function (el) {
    try { return el.matches(":focus-visible"); } catch (e) { return false; }
  };
  Array.prototype.forEach.call(dropdowns, function (item) {
    var toggle = item.querySelector(".nav-toggle");
    var timer = null;
    var quiet = false;
    var cancel = function () { if (timer) { clearTimeout(timer); timer = null; } };
    if (toggle) {
      toggle.addEventListener("click", function () { cancel(); setOpen(item, !item.classList.contains("open")); });
    }
    item.addEventListener("mouseenter", function () { if (canHover()) { cancel(); setOpen(item, true); } });
    item.addEventListener("mouseleave", function () {
      if (canHover()) { cancel(); timer = setTimeout(function () { setOpen(item, false); }, 120); }
    });
    item.addEventListener("focusin", function (event) {
      if (!quiet && keyboardFocus(event.target)) { cancel(); setOpen(item, true); }
    });
    item.addEventListener("focusout", function (event) {
      if (!event.relatedTarget || !item.contains(event.relatedTarget)) setOpen(item, false);
    });
    item.addEventListener("click", function (event) {
      if (event.target.closest && event.target.closest(".dropdown a")) setOpen(item, false);
    });
    item.addEventListener("keydown", function (event) {
      if (event.key === "Escape" || event.key === "Esc") {
        var inside = item.contains(document.activeElement);
        setOpen(item, false);
        if (inside && toggle) { quiet = true; toggle.focus(); quiet = false; }
      }
    });
  });
  document.addEventListener("click", function (event) {
    Array.prototype.forEach.call(dropdowns, function (item) { if (!item.contains(event.target)) setOpen(item, false); });
  });
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
