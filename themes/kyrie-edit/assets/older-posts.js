(function () {
  var feed = document.getElementById('latest-feed');
  var older = document.getElementById('older-link');
  var newer = document.getElementById('newer-link');
  if (!feed || !older || !newer || !window.fetch) return;

  var PER_PAGE = 12;
  var page = parseInt(new URLSearchParams(location.search).get('page'), 10) || 1;
  if (page < 2) return; // 1ページ目はそのまま表示する

  function key(href) {
    var path = new URL(href, location.href).pathname;
    try { path = decodeURIComponent(path); } catch (e) {}
    return path.replace(/\/$/, '');
  }

  // 最初から書き出されている最新12件は、2ページ目以降から除く
  var shown = {};
  Array.prototype.forEach.call(feed.querySelectorAll('.page-list-items a'), function (a) {
    shown[key(a.getAttribute('href'))] = true;
  });
  feed.style.visibility = 'hidden';

  fetch(feed.getAttribute('data-index'))
    .then(function (res) {
      if (!res.ok) throw new Error('index');
      return res.json();
    })
    .then(function (docs) {
      var rest = docs.filter(function (d) {
        return d.path !== 'index.md' && d.path !== 'about.md' &&
          !/\/index\.md$/.test(d.path) && !shown[key(d.url)];
      });
      rest.sort(function (a, b) {
        var x = a.date || '', y = b.date || '';
        if (x !== y) return x < y ? 1 : -1;
        return a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
      });

      var last = 1 + Math.ceil(rest.length / PER_PAGE);
      page = Math.min(page, last);
      if (page < 2) return;

      var list = document.createElement('ul');
      list.className = 'page-list-items';
      rest.slice((page - 2) * PER_PAGE, (page - 1) * PER_PAGE).forEach(function (p) {
        var li = document.createElement('li');
        if (p.date) li.setAttribute('data-published-date', p.date);
        var a = document.createElement('a');
        a.href = p.url;
        a.textContent = p.title;
        li.appendChild(a);
        list.appendChild(li);
      });
      feed.textContent = '';
      feed.appendChild(list);

      newer.hidden = false;
      newer.href = page === 2 ? location.pathname : '?page=' + (page - 1);
      older.hidden = page >= last;
      older.href = '?page=' + (page + 1);
    })
    .catch(function () { /* 読み込めないときは最新12件のまま */ })
    .then(function () { feed.style.visibility = ''; });
})();
