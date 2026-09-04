/* ==========================================================================
   Four Schmucks Film Ratings — coverage registry
   --------------------------------------------------------------------------
   THIS IS THE SINGLE SOURCE OF TRUTH for the ranked coverage table, the stat
   row and the grade distribution on movies.html. Nothing on that page hard-
   codes a title; everything below the podium renders from this array.

   TO ADD A REVIEW: append one object, set its `rank`, and shift the ranks of
   anything it displaces. Nothing else needs editing — grades, rewatch ratings,
   quotability and every derived statistic are computed from the raw fields.

     { rank: 12, title: 'Heat', year: 1995, note: 'very good',
       rewatch: 'yes', quotable: 'a few' }

   Fields — write them in your own words, not in grades:
     rank      position in the ranking. 100 is the quarantine slot: an unfinished
               film, ranked nowhere, kept on the books as a matter of record.
     title     as it appears on the poster
     year      release year, or null if unrecorded
     note      the raw verdict. Mapped to a letter grade by NOTE_GRADE below.
     rewatch   would you watch it again. Mapped by REWATCH.
     quotable  does anything stick. Mapped by QUOTABLE.

   Any of note / rewatch / quotable may be '' — the row renders as
   "coverage pending" rather than guessing. If you use a word the maps below
   don't know, the row still renders and the console logs the unknown term, so
   drift shows up the first time the page is opened rather than silently.
   ========================================================================== */

window.SCHMUCK_FILMS = [
  { rank:   1, title: 'Good Will Hunting',                        year: 1997, note: 'loved it',        rewatch: 'yes',             quotable: 'no'    },
  { rank:   2, title: 'Everything Everywhere All at Once',        year: 2022, note: 'loved it',        rewatch: 'yes',             quotable: 'yes'   },
  { rank:   3, title: '1917',                                     year: 2019, note: 'very good',       rewatch: 'yes',             quotable: 'no'    },
  { rank:   4, title: 'Glengarry Glen Ross',                      year: 1992, note: 'very good',       rewatch: 'yes',             quotable: 'a few' },
  { rank:   5, title: 'Requiem for a Dream',                      year: 2000, note: 'very good',       rewatch: 'i dont think so', quotable: 'no'    },
  { rank:   6, title: 'Midnight Run',                             year: 1988, note: 'fun watch, long', rewatch: 'yes',             quotable: 'no'    },
  { rank:   7, title: 'Platoon',                                  year: 1986, note: 'very good',       rewatch: 'yes',             quotable: 'no'    },
  { rank:   8, title: 'The Lighthouse',                           year: 2019, note: 'very good',       rewatch: 'yes',             quotable: 'yes'   },
  { rank:   9, title: 'Get Shorty',                               year: 1995, note: 'fun watch',       rewatch: 'yes',             quotable: 'no'    },
  { rank:  10, title: 'Once Upon a Time in Hollywood',            year: 2019, note: 'good',            rewatch: 'yes',             quotable: 'yes'   },
  { rank:  11, title: 'My Cousin Vinny',                          year: 1992, note: 'good',            rewatch: 'yes',             quotable: 'yes'   },
  { rank:  12, title: 'The Silence of the Lambs',                 year: 1991, note: 'good',            rewatch: 'nah',             quotable: ''      },
  { rank:  13, title: 'American Fiction',                         year: 2023, note: 'good',            rewatch: 'nah',             quotable: 'no'    },
  { rank:  14, title: 'Uncut Gems',                               year: 2019, note: 'good, stressful', rewatch: 'nah',             quotable: 'no'    },
  { rank:  15, title: 'A Few Good Men',                           year: 1992, note: 'good',            rewatch: 'yes',             quotable: 'yes'   },
  { rank:  16, title: 'Layer Cake',                               year: 2004, note: 'good',            rewatch: 'yes',             quotable: 'no'    },
  { rank:  17, title: 'Training Day',                             year: 2001, note: 'good',            rewatch: 'yes',             quotable: 'yes'   },
  { rank:  18, title: 'Room',                                     year: 2015, note: 'good',            rewatch: 'nah',             quotable: 'no'    },
  { rank:  19, title: 'Clear and Present Danger',                 year: 1994, note: 'good',            rewatch: 'if its on',       quotable: 'no'    },
  { rank:  20, title: 'Patriot Games',                            year: 1992, note: 'good',            rewatch: 'if its on',       quotable: 'no'    },
  { rank:  21, title: 'The Naked Gun',                            year: 1988, note: 'good',            rewatch: 'if its on',       quotable: 'yes'   },
  { rank:  22, title: 'Tombstone',                                year: 1993, note: 'good',            rewatch: 'nah',             quotable: 'no'    },
  { rank:  23, title: 'Ex Machina',                               year: 2014, note: 'good',            rewatch: 'nah',             quotable: 'no'    },
  { rank:  24, title: 'Gangs of New York',                        year: 2002, note: 'good',            rewatch: 'nah',             quotable: 'yes'   },
  { rank:  25, title: 'Behind Enemy Lines',                       year: 2001, note: 'meh',             rewatch: 'nah',             quotable: 'no'    },
  { rank:  26, title: 'Predator',                                 year: 1987, note: 'meh',             rewatch: 'nah',             quotable: 'yes'   },
  { rank:  27, title: 'Dungeons & Dragons: Honor Among Thieves',  year: 2023, note: '',                rewatch: '',                quotable: ''      },
  { rank:  28, title: 'King of New York',                         year: 1991, note: 'meh',             rewatch: 'nah',             quotable: 'no'    },
  { rank:  29, title: 'Network',                                  year: 1976, note: 'meh',             rewatch: 'nah',             quotable: 'no'    },
  { rank:  30, title: 'American Psycho',                          year: 2000, note: 'not for me',      rewatch: 'nah',             quotable: 'no'    },
  { rank:  31, title: 'The Manchurian Candidate',                 year: 2004, note: 'let down',        rewatch: 'nah',             quotable: 'no'    },
  { rank:  32, title: 'Serpico',                                  year: 1973, note: 'predictable',     rewatch: 'nah',             quotable: 'no'    },
  { rank:  33, title: 'The Breakfast Club',                       year: 1985, note: 'boring',          rewatch: 'nah',             quotable: 'yes'   },
  { rank: 100, title: 'A Serious Man',                            year: null, note: 'couldnt get into it', rewatch: 'nope',        quotable: ''      }
];

/* ==========================================================================
   Rendering. Data above, presentation below — the page holds neither.
   Everything here is a no-op unless the coverage mounts exist, so loading this
   file on another page costs one array and nothing else.
   ========================================================================== */

(function () {
  'use strict';

  var films = window.SCHMUCK_FILMS || [];

  // The ladder, best to worst. Index into this is the sort key and the tier.
  var SCALE = ['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'C', 'WD', 'NR'];

  // Raw verdict -> grade. Keys are lowercased and matched whole; anything the
  // analyst says that isn't here comes through as NR with a console warning.
  var NOTE_GRADE = {
    'loved it': 'AAA',
    'very good': 'AA',
    'fun watch': 'A',
    'fun watch, long': 'A',
    'good': 'BBB',
    'good, stressful': 'BBB',
    'meh': 'BB',
    'not for me': 'B',
    'let down': 'B',
    'predictable': 'B',
    'boring': 'C',
    'couldnt get into it': 'WD'
  };

  var REWATCH = {
    'yes': { label: 'High', level: 3 },
    'if its on': { label: 'Passive', level: 2 },
    'i dont think so': { label: 'Low', level: 1 },
    'nah': { label: 'None', level: 0 },
    'nope': { label: 'None', level: 0 }
  };

  var QUOTABLE = {
    'yes': { label: 'High', level: 2 },
    'a few': { label: 'Moderate', level: 1 },
    'no': { label: 'Nil', level: 0 }
  };

  var UNRATED = { label: '—', level: -1 };

  function lookup(map, raw, what, title) {
    var key = String(raw || '').trim().toLowerCase();
    if (!key) return UNRATED;
    if (map[key]) return map[key];
    console.warn('films.js: unknown ' + what + ' "' + raw + '" on "' + title + '" — rendered as unrated');
    return UNRATED;
  }

  // One pass, up front: everything the table, the stats and the filters need.
  var rated = films.map(function (f) {
    var noteKey = String(f.note || '').trim().toLowerCase();
    var grade = noteKey ? NOTE_GRADE[noteKey] : null;
    if (noteKey && !grade) {
      console.warn('films.js: unknown verdict "' + f.note + '" on "' + f.title + '" — rendered as NR');
    }
    return {
      rank: f.rank,
      title: f.title,
      year: f.year,
      note: f.note || '',
      grade: grade || 'NR',
      tier: SCALE.indexOf(grade || 'NR'),
      rewatch: lookup(REWATCH, f.rewatch, 'rewatch value', f.title),
      quotable: lookup(QUOTABLE, f.quotable, 'quotable value', f.title)
    };
  });

  var IG = SCALE.indexOf('BBB');   // investment-grade floor
  var SPEC = SCALE.indexOf('BB');  // first speculative tier

  var FILTERS = [
    { key: 'all',      label: 'All coverage',      test: function ()  { return true; } },
    { key: 'top',      label: 'AA and above',      test: function (f) { return f.tier <= SCALE.indexOf('AA'); } },
    { key: 'ig',       label: 'Investment grade',  test: function (f) { return f.tier <= IG; } },
    { key: 'spec',     label: 'Speculative',       test: function (f) { return f.tier >= SPEC && f.grade !== 'NR' && f.grade !== 'WD'; } },
    { key: 'rewatch',  label: 'High rewatch',      test: function (f) { return f.rewatch.level === 3; } },
    { key: 'quotable', label: 'Quotable',          test: function (f) { return f.quotable.level >= 1; } }
  ];

  var COLUMNS = [
    { key: 'rank',     label: 'Rank',     sort: function (f) { return f.rank; } },
    { key: 'title',    label: 'Title',    sort: function (f) { return f.title.toLowerCase(); } },
    { key: 'year',     label: 'Year',     sort: function (f) { return f.year || 9999; } },
    { key: 'grade',    label: 'Grade',    sort: function (f) { return f.tier; } },
    { key: 'note',     label: 'Analyst note', sort: null },
    { key: 'rewatch',  label: 'Rewatch',  sort: function (f) { return -f.rewatch.level; } },
    { key: 'quotable', label: 'Quotable', sort: function (f) { return -f.quotable.level; } }
  ];

  var state = { filter: 'all', sort: 'rank', dir: 1 };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* --- stats --------------------------------------------------------------- */

  function median(nums) {
    if (!nums.length) return null;
    var s = nums.slice().sort(function (a, b) { return a - b; });
    var m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
  }

  function renderStats() {
    var host = document.querySelector('[data-film-stats]');
    if (!host) return;

    // NR has no verdict and WD has no complete viewing — neither carries a grade,
    // so neither belongs in the denominator of a grade ratio.
    var graded = rated.filter(function (f) { return f.grade !== 'NR' && f.grade !== 'WD'; });
    var ig = graded.filter(function (f) { return f.tier <= IG; }).length;
    var high = rated.filter(function (f) { return f.rewatch.level === 3; }).length;
    var med = median(rated.map(function (f) { return f.year; }).filter(Boolean));

    var stats = [
      { num: String(rated.length), label: 'Titles under coverage' },
      { num: graded.length ? Math.round((ig / graded.length) * 100) + '%' : '—', label: 'Investment grade or better' },
      { num: String(high), label: 'Rated high rewatch liquidity' },
      { num: med ? String(med) : '—', label: 'Median year of issue' }
    ];

    var frag = document.createDocumentFragment();
    stats.forEach(function (s) {
      var d = el('div', 'stat reveal');
      d.appendChild(el('div', 'num', s.num));
      d.appendChild(el('div', 'label', s.label));
      frag.appendChild(d);
    });
    host.innerHTML = '';
    host.appendChild(frag);
  }

  /* --- grade distribution -------------------------------------------------- */

  function renderDistribution() {
    var host = document.querySelector('[data-film-distribution]');
    if (!host) return;

    var counts = {};
    rated.forEach(function (f) { counts[f.grade] = (counts[f.grade] || 0) + 1; });

    var bar = el('div', 'dist');
    var key = el('ul', 'dist-key');

    SCALE.forEach(function (g) {
      var n = counts[g];
      if (!n) return;

      var seg = el('div', 'dist-seg');
      seg.style.flexGrow = String(n);
      seg.setAttribute('data-grade', g);
      seg.title = n + ' at ' + g;
      bar.appendChild(seg);

      var li = el('li');
      var swatch = el('span', 'dist-dot');
      swatch.setAttribute('data-grade', g);
      li.appendChild(swatch);
      li.appendChild(el('span', 'dist-grade', g));
      li.appendChild(el('span', 'dist-count', String(n)));
      key.appendChild(li);
    });

    host.innerHTML = '';
    host.append(bar, key);
  }

  /* --- coverage table ------------------------------------------------------ */

  function visible() {
    var f = FILTERS.filter(function (x) { return x.key === state.filter; })[0] || FILTERS[0];
    var col = COLUMNS.filter(function (c) { return c.key === state.sort; })[0] || COLUMNS[0];
    var rows = rated.filter(f.test);

    return rows.sort(function (a, b) {
      var av = col.sort(a), bv = col.sort(b);
      if (av < bv) return -1 * state.dir;
      if (av > bv) return 1 * state.dir;
      return a.rank - b.rank;   // stable secondary key, so ties never shuffle
    });
  }

  function cell(row, text, cls) {
    var td = el('td', cls, text);
    td.setAttribute('data-label', row);
    return td;
  }

  function renderBody(tbody, caption) {
    var rows = visible();
    tbody.innerHTML = '';

    rows.forEach(function (f) {
      var tr = el('tr');
      if (f.rank === 100) tr.className = 'quarantined';
      if (f.grade === 'NR') tr.classList.add('pending');

      var rank = cell('Rank', f.rank === 100 ? '—' : String(f.rank), 'c-rank');
      tr.appendChild(rank);

      var td = el('td', 'c-title');
      td.setAttribute('data-label', 'Title');
      td.appendChild(el('span', 'film-title', f.title));
      if (f.rank === 100) td.appendChild(el('span', 'film-flag', 'Unfinished'));
      tr.appendChild(td);

      tr.appendChild(cell('Year', f.year ? String(f.year) : '—', 'c-year'));

      var g = el('td', 'c-grade');
      g.setAttribute('data-label', 'Grade');
      var pill = el('span', 'grade', f.grade);
      pill.setAttribute('data-grade', f.grade);
      g.appendChild(pill);
      tr.appendChild(g);

      tr.appendChild(cell('Analyst note', f.note ? '"' + f.note + '"' : 'coverage pending', 'c-note'));
      tr.appendChild(cell('Rewatch', f.rewatch.label, 'c-rewatch'));
      tr.appendChild(cell('Quotable', f.quotable.label, 'c-quotable'));

      tbody.appendChild(tr);
    });

    if (caption) {
      caption.textContent = rows.length === rated.length
        ? 'Showing all ' + rated.length + ' titles under coverage.'
        : 'Showing ' + rows.length + ' of ' + rated.length + ' titles.';
    }
  }

  function renderTable() {
    var host = document.querySelector('[data-film-table]');
    if (!host) return;

    var table = el('table', 'coverage');
    var thead = el('thead');
    var htr = el('tr');

    COLUMNS.forEach(function (c) {
      var th = el('th', 'h-' + c.key);
      th.scope = 'col';
      if (!c.sort) {
        th.textContent = c.label;
      } else {
        var btn = el('button', 'sort-btn', c.label);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          // Same column toggles direction; a new column starts ascending.
          if (state.sort === c.key) state.dir = -state.dir;
          else { state.sort = c.key; state.dir = 1; }
          syncHeaders(thead);
          renderBody(tbody, caption);
        });
        th.appendChild(btn);
      }
      th.setAttribute('data-col', c.key);
      htr.appendChild(th);
    });

    thead.appendChild(htr);
    var tbody = el('tbody');
    table.append(thead, tbody);

    var caption = el('p', 'coverage-caption');

    host.innerHTML = '';
    var scroller = el('div', 'coverage-scroll');
    scroller.appendChild(table);
    host.append(scroller, caption);

    syncHeaders(thead);
    renderBody(tbody, caption);
    renderFilters(tbody, caption);
  }

  function syncHeaders(thead) {
    thead.querySelectorAll('th').forEach(function (th) {
      var active = th.getAttribute('data-col') === state.sort;
      th.setAttribute('aria-sort', active ? (state.dir === 1 ? 'ascending' : 'descending') : 'none');
    });
  }

  function renderFilters(tbody, caption) {
    var host = document.querySelector('[data-film-filters]');
    if (!host) return;

    var list = el('div', 'filter-row');
    FILTERS.forEach(function (f) {
      var b = el('button', 'filter-chip', f.label);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(state.filter === f.key));
      b.addEventListener('click', function () {
        state.filter = f.key;
        list.querySelectorAll('.filter-chip').forEach(function (x) {
          x.setAttribute('aria-pressed', String(x === b));
        });
        renderBody(tbody, caption);
      });
      list.appendChild(b);
    });

    host.innerHTML = '';
    host.appendChild(list);
  }

  function init() {
    if (!document.querySelector('[data-film-table]')) return;  // not the ratings page
    renderStats();
    renderDistribution();
    renderTable();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
