/* 記事本文の [card: タイトル](URL) をリンクカードに置き換える */
(function () {
  var box = document.querySelector(".page-content");
  if (!box) return;
  var PREFIX = /^\s*card\s*[:：]\s*/i;
  Array.prototype.slice.call(box.querySelectorAll("a[href]")).forEach(function (a) {
    var text = a.textContent;
    if (!PREFIX.test(text)) return;
    var url;
    try { url = new URL(a.href); } catch (e) { return; }
    if (url.protocol !== "http:" && url.protocol !== "https:") return;
    var title = text.replace(PREFIX, "").trim() || url.hostname;

    var card = document.createElement("a");
    card.className = "linkcard";
    card.href = a.href;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    var iconBox = document.createElement("span");
    iconBox.className = "linkcard-iconbox";

    var icon = document.createElement("img");
    icon.className = "linkcard-icon";
    icon.alt = "";
    icon.loading = "lazy";
    icon.src = "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(url.hostname) + "&sz=128";
    icon.addEventListener("error", function () { iconBox.style.display = "none"; });
    iconBox.appendChild(icon);

    var body = document.createElement("span");
    body.className = "linkcard-body";
    var t = document.createElement("span");
    t.className = "linkcard-title";
    t.textContent = title;
    var u = document.createElement("span");
    u.className = "linkcard-url";
    u.textContent = a.href.replace(/^https?:\/\//, "");
    body.appendChild(t);
    body.appendChild(u);

    card.appendChild(iconBox);
    card.appendChild(body);

    var p = a.parentNode;
    if (p && p.tagName === "P" && p.childNodes.length === 1) {
      p.parentNode.replaceChild(card, p);
    } else {
      p.replaceChild(card, a);
    }
  });
})();
