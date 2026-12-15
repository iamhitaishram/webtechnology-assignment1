$(function () {
  // Mobile navigation
  $(".menu-toggle").on("click", function () {
    const open = $(".nav-links").hasClass("open");
    $(".nav-links").toggleClass("open");
    $(this).attr("aria-expanded", String(!open));
  });

  // Light/dark theme toggle (saved for this browser)
  const savedTheme = localStorage.getItem("hitaish-theme");
  if (savedTheme) $("html").attr("data-theme", savedTheme);
  $(".theme-toggle").on("click", function () {
    const next = $("html").attr("data-theme") === "dark" ? "light" : "dark";
    if (next === "light") $("html").removeAttr("data-theme");
    else $("html").attr("data-theme", next);
    localStorage.setItem("hitaish-theme", next);
  });

  // Print or save the current page as PDF
  $(".print-button").on("click", function () { window.print(); });

  // Current year in footer
  $(".year").text(new Date().getFullYear());
});