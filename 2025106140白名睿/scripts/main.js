
/* ============================================================
   main.js —— 作业3 交互：主题记忆 / 数字计数 / 成就筛选 / 导航高亮
   原生 JS，无依赖；所有动画默认不改变初始可见性，保证无头截图可读
   ============================================================ */
(function () {
  'use strict';
  var root = document.documentElement;

  /* 1. 主题：localStorage + ?theme= 参数（后者优先，便于核验截图） */
  var KEY = 'bmr-profile-theme';
  var q = location.search.match(/[?&]theme=(dark|light)/);
  var saved = q ? q[1] : (localStorage.getItem(KEY) || 'dark');
  root.setAttribute('data-theme', saved);
  var btn = document.getElementById('themeBtn');
  if (btn) {
    btn.textContent = saved === 'dark' ? '\u25D0' : '\u25D1';
    btn.setAttribute('aria-label', '切换明暗主题');
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem(KEY, next);
      btn.textContent = next === 'dark' ? '\u25D0' : '\u25D1';
    });
  }

  /* 2. 概览数字：静态呈现最终值。
     不做滚动计数——页面加载/无头截图时若停在动画中间会显示错误的 0 或 1。 */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    el.textContent = el.getAttribute('data-count');
  });

  /* 3. 成就页筛选 */
  var fbtns = document.querySelectorAll('.filters button');
  if (fbtns.length) {
    fbtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-f');
        fbtns.forEach(function (x) { x.classList.toggle('on', x === b); });
        document.querySelectorAll('.group[data-g]').forEach(function (g) {
          g.style.display = (key === 'all' || g.getAttribute('data-g') === key) ? '' : 'none';
        });
        var total = document.getElementById('shownCount');
        if (total) {
          var n = 0;
          document.querySelectorAll('.group[data-g]').forEach(function (g) {
            if (g.style.display !== 'none') n += g.querySelectorAll('.row').length;
          });
          total.textContent = n;
        }
      });
    });
  }

  /* 4. 导航高亮（按当前文件名） */
  var file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(function (a) {
    if (a.getAttribute('href') === file) a.classList.add('active');
  });
})();
