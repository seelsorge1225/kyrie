/*!
 * 記事下の共有ボタン（URLコピー・Bluesky）
 * page.html のアイコン: Tabler Icons (https://tabler.io/icons)
 *
 * MIT License
 *
 * Copyright (c) 2020-2026 Paweł Kuna
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(function () {
  var copy = document.querySelector(".k-tool-copy");
  var bsky = document.querySelector(".k-tool-sky");
  var status = document.querySelector(".k-tool-note");
  if (!copy || !bsky || !status) return;

  function pageUrl() {
    var canonical = document.querySelector('link[rel="canonical"]');
    return canonical && canonical.href ? canonical.href : location.href.split("#")[0];
  }

  function heading() {
    var t = document.querySelector(".page-title");
    return t ? t.textContent.trim() : document.title;
  }

  var title = document.querySelector(".page-title");
  bsky.href = "https://bsky.app/intent/compose?text=" +
    encodeURIComponent((title ? title.textContent.trim() : document.title) + "\n" + pageUrl());

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      area.remove();
      if (ok) resolve(); else reject();
    });
  }

  var timer;
  copy.addEventListener("click", function () {
    clearTimeout(timer);
    copyText(heading() + "｜峰\n" + pageUrl()).then(function () {
      copy.classList.add("is-copied");
      status.textContent = "コピーしました";
    }, function () {
      status.textContent = "コピーできませんでした";
    }).then(function () {
      timer = setTimeout(function () {
        copy.classList.remove("is-copied");
        status.textContent = "";
      }, 2500);
    });
  });
})();
