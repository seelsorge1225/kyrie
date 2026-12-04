/* 本文フォントの選択を記憶し、別の記事ページでも引き継ぐ（localStorage） */
(function () {
  var KEY = "kyrie-font";
  var ids = ["mincho", "gothic", "ud"];
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (ids.indexOf(saved) !== -1) {
    var r = document.getElementById("font-" + saved);
    if (r) r.checked = true;
  }
  ids.forEach(function (id) {
    var el = document.getElementById("font-" + id);
    if (!el) return;
    el.addEventListener("change", function () {
      if (el.checked) { try { localStorage.setItem(KEY, id); } catch (e) {} }
    });
  });
})();
