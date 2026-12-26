/* Small enhancements. Everything here is optional: the pages work without it. */
(function () {
  "use strict";

  // Copy buttons on install commands.
  document.querySelectorAll(".cmd").forEach(function (cmd) {
    var code = cmd.querySelector("code");
    if (!code || !navigator.clipboard) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy " + (cmd.querySelector(".cmd__label") || { textContent: "" }).textContent + " command");
    var status = document.createElement("span");
    status.className = "visually-hidden";
    status.setAttribute("role", "status");
    var timer;
    var report = function (message) {
      clearTimeout(timer);
      btn.textContent = status.textContent = message;
      timer = setTimeout(function () { btn.textContent = "Copy"; status.textContent = ""; }, 1600);
    };
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        report("Copied");
      }, function () {
        report("Copy failed");
      });
    });
    cmd.appendChild(btn);
    cmd.appendChild(status);
  });

  // Code blocks that scroll sideways need a tab stop so keyboards can scroll them.
  var markScrollable = function () {
    document.querySelectorAll(".page pre").forEach(function (pre) {
      if (pre.scrollWidth > pre.clientWidth) pre.tabIndex = 0;
      else pre.removeAttribute("tabindex");
    });
  };
  markScrollable();
  window.addEventListener("resize", markScrollable);
  document.addEventListener("toggle", markScrollable, true);

  // Specimen view switch: all three panes, or one at a time.
  var spec = document.querySelector("[data-specimen]");
  if (spec) {
    // Browsers may restore an earlier choice on reload, so read it back.
    var checked = spec.querySelector('input[name="spec"]:checked');
    spec.setAttribute("data-view", checked ? checked.value : "all");
    document.documentElement.classList.add("js");
    spec.querySelectorAll('input[name="spec"]').forEach(function (r) {
      r.addEventListener("change", function () {
        if (r.checked) spec.setAttribute("data-view", r.value);
      });
    });
  }

  // Reference: filter rules by build, and make sure a hash target is visible.
  var filter = document.querySelector("[data-ref-filter]");
  if (filter) {
    var rules = Array.prototype.slice.call(document.querySelectorAll("section.rule, .rule [data-build]"));
    var items = Array.prototype.slice.call(document.querySelectorAll(".ref-toc li[data-build]"));
    var buttons = Array.prototype.slice.call(filter.querySelectorAll("button"));
    var count = document.createElement("p");
    count.className = "ref-count";
    count.setAttribute("role", "status");
    filter.parentNode.insertBefore(count, filter.nextSibling);
    filter.hidden = false;

    var apply = function (mode) {
      var shown = 0;
      var show = function (el) {
        var b = el.getAttribute("data-build");
        var ok = mode === "all" || b === "both" || b === mode;
        el.hidden = !ok;
        if (ok) shown++;
        return ok;
      };
      rules.forEach(show);
      shown = 0;
      items.forEach(show);
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === mode));
      });
      markScrollable();
      count.textContent = mode === "all" ? "" : "Showing " + shown + " of " + items.length + " sections.";
    };
    buttons.forEach(function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-filter")); });
    });

    var reveal = function () {
      var id = decodeURIComponent(location.hash.slice(1));
      var el = id && document.getElementById(id);
      if (el && el.closest("[hidden]")) {
        apply("all");
        el.scrollIntoView();
      }
    };
    window.addEventListener("hashchange", reveal);
    reveal();
  }
})();
