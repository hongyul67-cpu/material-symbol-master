/* ══════════════════════════════════════════════════════════════
   재료기호 마스터 — 그림 모음 (그림05 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기)과 lesson.js(수업 슬라이드)가 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', pages:[쪽번호…], slot:'자리id', draw:function(){ … } }
       pages — 배우기 몇 쪽(1부터)에 나오는지. 그 쪽 본문 바로 아래 「그림」 칸에 격자로 붙는다.
       slot  — 격자 대신 index.html 의 그 id 칸에 들어가는 그림(④쪽 열처리 표 위·아래).

   근거: 기계제도(2022 개정 · 웅보) Ⅰ-9 기계 재료 기호 표시(127~133쪽, 그림 Ⅰ-173~176)와
         옛 근거 기계제도(서울교과서 2015개정) Ⅰ-1 부품란(부품 번호는 아래에서 위로) · Ⅰ-9 기계 재료 기호(124~129쪽 —
         이 PC 의 2015 PDF(Ⅰ-9 119~128쪽 · 표 Ⅰ-21~29)와 번호가 안 맞아 다른 쇄·수업 자료에서 온 것으로 보임) —
         기호의 세 부분 · SM45C · SC450 · 열처리 도면 표시(전체 = 부품란·주서 / 일부 = 굵은 1점 쇄선) ·
         강의 열처리(담금질은 강종에 따라 가열 후 급랭 / 풀림 노 안에서 서서히 / 불림 공기 중).
   곡선의 기울기 · 부품 모양은 개념을 보이려는 그림이다(수치 없음).
   정답 유출: 슬라이드 빈칸의 답이 되는 글자는 ans:true — 슬라이드는 labels:false 로 불러 ? 로 가린다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout;

  /* 표 한 줄 — cols: [[x, w, 글자, {옵션}]] */
  function row(y, h, cols, o) {
    o = o || {};
    return cols.map(function (c) {
      return box(c[0], y, c[1], h, { fill: o.fill || C.paper, r: 0, w: 1.2 }) +
        t(c[0] + c[1] / 2, y + h / 2 + 1, c[2], Object.assign({ a: 'm', size: 13, halo: false }, c[3] || {}));
    }).join('');
  }
  /* 계단 축 (왼쪽 굵은 부분 + 오른쪽 가는 부분) */
  function shaft(x, y, o) {
    o = o || {};
    return F.poly([[x, y], [x + 110, y], [x + 110, y + 14], [x + 180, y + 14], [x + 180, y + 46], [x + 110, y + 46],
      [x + 110, y + 60], [x, y + 60]], { close: 1, fill: o.fill || C.grayL, w: 2.2 }) +
      line(x - 10, y + 30, x + 190, y + 30, { c: C.sub, w: 1, dash: 'center' });
  }

  return {

  /* ─────────── ① 부품란 ─────────── */
  'title-block': { pages: [1],
    cap: '부품란은 도면 오른쪽 아래 표제란 위에 붙는다 — 부품 번호는 아래에서 위로, 재질 칸에 재료 기호',
    draw: function () {
      var s = box(12, 12, 456, 286, { fill: C.paper, r: 0, w: 2.6 });
      /* 도형 — 본체 ① · 축 ② · 풀리 ③ */
      s += box(52, 96, 110, 84, { fill: C.grayL, r: 0, w: 2.2 });
      s += box(30, 124, 196, 28, { fill: C.blueL, c: C.blue, r: 0, w: 2 });
      s += box(200, 90, 22, 96, { fill: C.orangeL, c: C.orange, r: 0, w: 2 });
      var bal = function (bx, by, px, py, k) {
        return line(bx, by, px, py, { w: 1.2 }) + '<circle cx="' + px + '" cy="' + py + '" r="3" fill="' + C.ink + '"/>' +
          F.circle(bx, by, 14, { fill: C.paper, w: 1.6, label: k, size: 15 });
      };
      s += bal(76, 56, 90, 96, '1') + bal(44, 222, 44, 152, '2') + bal(240, 56, 214, 90, '3');
      /* 부품란 — 제목 줄이 맨 아래, 1 번이 그 바로 위 */
      var X = [264, 300, 368], W = [36, 68, 92], y0 = 150, h = 22;
      [['3', '풀리', 'GC200'], ['2', '축', 'SM45C'], ['1', '본체', 'GC250']].forEach(function (r, i) {
        s += row(y0 + i * h, h, [[X[0], W[0], r[0]], [X[1], W[1], r[1]], [X[2], W[2], r[2], { b: 1, c: C.orange }]]);
      });
      s += row(y0 + 3 * h, h, [[X[0], W[0], '품번'], [X[1], W[1], '품명'], [X[2], W[2], '재질', { b: 1, c: C.orange }]], { fill: C.grayL });
      s += box(264, 238, 196, 52, { fill: C.grayL, r: 0, w: 1.6 }) + t(362, 256, '표제란', { a: 'm', b: 1, size: 15, halo: false }) +
        t(362, 276, '도명 · 척도 · 투상법', { a: 'm', size: 13, c: C.sub, halo: false });
      s += box(262, 148, 200, 92, { fill: 'none', c: C.blue, r: 3, w: 2.4 });
      s += t(362, 132, '부품란', { a: 'm', b: 1, c: C.blue });
      s += arrow(252, 234, 252, 156, { c: C.sub, w: 1.4, head: 8 }) + t(244, 262, '번호는 아래 → 위', { a: 'e', size: 13, c: C.sub });
      return F.svg(480, 310, s);
    } },

  /* ─────────── ② 세 부분 ─────────── */
  'three-parts': { pages: [2],
    cap: '같은 자리, 다른 뜻 — SM45C 의 45 는 탄소 함유량, SC450 의 450 은 최저 인장 강도',
    draw: function () {
      var cx = [[26, 58], [90, 58], [154, 84]], col = [C.blue, C.green, C.orange], fl = [C.blueL, C.greenL, C.orangeL];
      var s = t(55, 30, '재질', { a: 'm', b: 1, size: 15, c: C.blue, ans: 1 }) + t(119, 30, '규격·제품명', { a: 'm', b: 1, size: 14, c: C.green, ans: 1 }) +
        t(196, 30, '종류', { a: 'm', b: 1, size: 15, c: C.orange, ans: 1 });
      var rows = [
        { y: 50, p: ['S', 'M', '45C'], m: ['강', '기계 구조용', ''], big: '평균 탄소 함유량', val: '0.45 %', nm: '기계 구조용 탄소강' },
        { y: 148, p: ['S', 'C', '450'], m: ['강', '주조품', ''], big: '최저 인장 강도', val: '450 N/mm²', nm: '탄소 주강품' }];
      rows.forEach(function (r) {
        r.p.forEach(function (ch, i) {
          s += box(cx[i][0], r.y, cx[i][1], 46, { fill: fl[i], c: col[i], w: 2, label: ch, size: 26, lc: col[i] });
          if (r.m[i]) s += t(cx[i][0] + cx[i][1] / 2, r.y + 62, r.m[i], { a: 'm', size: 13, c: col[i] });
        });
        s += arrow(244, r.y + 23, 268, r.y + 23, { c: C.orange, w: 1.8, head: 9 });
        s += t(278, r.y + 8, r.big, { size: 15, c: C.orange }) + t(278, r.y + 34, r.val, { b: 1, size: 19, c: C.orange });
        s += t(278, r.y + 62, r.nm, { size: 13, c: C.sub });
      });
      s += line(16, 132, 464, 132, { c: C.edge, w: 1.2 });
      s += t(240, 244, '끝 숫자는 재료마다 뜻이 다르다', { a: 'm', b: 1 });
      return F.svg(480, 262, s);
    } },

  /* ─────────── ④ 열처리 ─────────── */
  'heat-mark': { slot: 'htFig',
    cap: '부품 전체를 열처리하면 부품란·주서에 글로, 일부만 하면 그 범위에 굵은 1점 쇄선을 긋고 방법을 적는다',
    draw: function () {
      var s = t(118, 26, '부품 전체', { a: 'm', b: 1 }) + t(118, 48, '글로 적는다', { a: 'm', size: 13, c: C.sub, ans: 1 });
      s += shaft(30, 70, { fill: C.orangeL });
      s += row(160, 22, [[16, 64, '품명'], [80, 70, '재질'], [150, 76, '비고']], { fill: C.grayL });
      s += row(182, 22, [[16, 64, '편심축'], [80, 70, 'SCM415'], [150, 76, '전체 열처리', { b: 1, c: C.orange }]]);
      s += t(118, 226, '또는 주서에', { a: 'm', size: 13, c: C.sub }) + t(118, 246, '「전체 열처리 HRC 50±2」', { a: 'm', size: 13, c: C.orange });
      s += line(240, 14, 240, 258, { c: C.edge, w: 1.2 });
      s += t(362, 26, '부품 일부', { a: 'm', b: 1 }) + t(362, 48, '범위를 선으로 보인다', { a: 'm', size: 13, c: C.sub });
      s += shaft(270, 96);
      s += line(384, 100, 448, 100, { c: C.orange, w: 3.4, dash: 'center' });
      s += t(416, 82, '침탄 담금질', { a: 'm', b: 1, size: 15, c: C.orange });
      s += callout(400, 101, 330, 196, '굵은 1점 쇄선', { c: C.orange, tc: C.orange, b: 1, size: 14, a: 'e' });
      s += t(362, 224, '외형선에 나란히,', { a: 'm', size: 13 }) + t(362, 244, '조금 떼어서 긋는다', { a: 'm', size: 13 });
      return F.svg(480, 262, s);
    } },

  'heat-cool': { slot: 'htCool',
    cap: '강종에 맞춰 가열하는 온도와 냉각 방법이 달라진다 — 담금질(급랭) · 불림(공기 중) · 풀림(노 안에서 서서히) · 뜨임(다시 가열)',
    draw: function () {
      var X0 = 52, B = 244, T = 76, s = '';
      s += arrow(X0, B, 466, B, { w: 1.6, head: 9 }) + arrow(X0, B, X0, 22, { w: 1.6, head: 9 });
      s += t(462, B + 18, '시간', { a: 'e', size: 13, c: C.sub }) + t(X0 + 8, 26, '온도', { size: 13, c: C.sub });
      s += line(X0, T, 460, T, { c: C.grayM, w: 1.2, dash: '5 4' }) + t(X0 - 6, T, '가열\n온도', { a: 'e', size: 13, c: C.sub });
      /* 가열 · 유지 */
      s += F.poly([[X0, B], [120, T], [168, T]], { w: 2.6 });
      s += t(72, 150, '가열', { size: 14, b: 1 });
      /* 풀림 — 노 안에서 서서히 */
      s += F.path('M168,' + T + ' C300,' + (T + 6) + ' 400,150 458,228', { c: C.orange, w: 2.6 });
      s += t(356, 104, '풀림', { b: 1, c: C.orange }) + t(356, 124, '노 안에서 서서히', { size: 13, c: C.orange });
      /* 불림 — 공기 중에서 */
      s += F.path('M168,' + T + ' C220,' + (T + 10) + ' 262,190 330,236', { c: C.green, w: 2.6 });
      s += t(268, 156, '불림', { b: 1, c: C.green }) + t(268, 176, '공기 중에서', { size: 13, c: C.green });
      /* 담금질 — 물·기름에 급랭, 이어서 뜨임 */
      s += F.poly([[168, T], [184, B - 4]], { c: C.blue, w: 2.6 });
      s += t(160, 138, '담금질', { a: 'e', b: 1, c: C.blue }) + t(160, 158, '물·기름에\n급랭', { a: 'e', size: 13, c: C.blue, v: 'top' });
      s += F.poly([[184, B - 4], [206, 196], [236, 196], [256, B - 4]], { c: C.ink, w: 2, dash: '6 4' });
      s += t(222, 180, '뜨임', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 278, s);
    } }
  };
})();
