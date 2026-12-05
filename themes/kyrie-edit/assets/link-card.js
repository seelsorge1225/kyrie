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

    var icon = document.createElement("img");
    icon.className = "linkcard-icon";
    icon.alt = "";
    icon.width = 32;
    icon.height = 32;
    icon.loading = "lazy";
    icon.src = "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(url.hostname) + "&sz=64";
    icon.addEventListener("error", function () { icon.style.display = "none"; });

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

    card.appendChild(icon);
    card.appendChild(body);

    var p = a.parentNode;
    if (p && p.tagName === "P" && p.childNodes.length === 1) {
      p.parentNode.replaceChild(card, p);
    } else {
      p.replaceChild(card, a);
    }
  });
})();
