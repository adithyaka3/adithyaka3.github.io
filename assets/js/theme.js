/* Light/dark theme toggle. The page loads in the light theme unless the
   visitor previously chose dark (see the inline script in _includes/head.html). */
(function () {
  var root = document.documentElement;
  var button = document.querySelector(".theme-toggle");
  if (!button) return;

  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }

  function sync() {
    button.setAttribute("aria-pressed", isDark() ? "true" : "false");
  }

  button.addEventListener("click", function () {
    var dark = !isDark();
    if (dark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (e) {}
    sync();
  });

  sync();
})();
