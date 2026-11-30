(function () {
  'use strict';

  var STORAGE_NOTES_KEY = 'sakina_winhelp_notes_v1';
  var STORAGE_DRAFT_KEY = 'sakina_winhelp_draft_v1';

  var CATEGORIES = [
    { id: 'self-worth', title: 'تجاوز الإحباط والثقة بالنفس' },
    { id: 'passion-place', title: 'الشغف والمكان الصحيح' },
    { id: 'serenity', title: 'الطمأنينة وراحة البال' },
    { id: 'steady-progress', title: 'خطوات النجاح والهدوء' }
  ];

  var CURATED_QUOTES = [
    // 1. تجاوز الإحباط والثقة بالنفس
    {
      id: 'q1',
      categoryId: 'self-worth',
      text: 'لا تلتفتي لأي صوتٍ يحاول ==إحباطكِ== أو التقليل من شأنكِ؛ فأنتِ ==أسمى قدراً==، وأرفع مكانةً، وأقوى من أن يُنال من عزيمتكِ.'
    },
    {
      id: 'q2',
      categoryId: 'self-worth',
      text: 'قيمةُ الإنسان لا يحدّدها رأيُ عابرٍ ولا كلمةٌ قاسية؛ بل ==ثباتُ معدنه== ونقاءُ قلبه، وما يحمله من ==أثرٍ طيّب==.'
    },
    {
      id: 'q3',
      categoryId: 'self-worth',
      text: 'حين يكثرُ الضجيج حولكِ، تذكّري أنّ ==الهدوء قوّة==، وأنّ تجاهل ما لا يليق بكِ هو ==أرقى صور الاحترام== لنفسكِ.'
    },
    {
      id: 'q4',
      categoryId: 'self-worth',
      text: 'لا تُقارني رحلتكِ بأحد؛ لكلّ خطوةٍ ==توقيتُها المناسب==، ولكلّ جهدٍ صادقٍ ==ثمرةٌ لا تضيع==.'
    },

    // 2. الشغف والمكان الصحيح
    {
      id: 'q5',
      categoryId: 'passion-place',
      text: 'لأنَّ الأماكِن الخاطِئة ==تُجرِّدُك الشَّغف==، فادعُ الله أن يهِبَك مع تمام الشغف ==صواب المكان==.'
    },
    {
      id: 'q6',
      categoryId: 'passion-place',
      text: 'وجودكِ في ==المكان الذي يقدّركِ== لا يغيّر يومكِ فحسب، بل يُعيد إليكِ ==نور الشغف== وراحةَ البال.'
    },
    {
      id: 'q7',
      categoryId: 'passion-place',
      text: 'أحياناً لا يكون الخلل في طموحكِ ولا في قدراتكِ، بل في ==بيئةٍ لم تعرف قيمتكِ==؛ فاختاري دائماً ما ==يليقُ بصفاء روحكِ==.'
    },
    {
      id: 'q8',
      categoryId: 'passion-place',
      text: 'ابقي قريبةً من كلّ ما يضيف لكِ ==طمأنينةً ونضجاً==، وابتعدي بهدوءٍ عن كلّ ما ==يستنزفُ طاقتكِ==.'
    },

    // 3. الطمأنينة وراحة البال
    {
      id: 'q9',
      categoryId: 'serenity',
      text: '﴿ لَا تَحْزَنْ ==إِنَّ اللَّهَ مَعَنَا== ﴾',
      subtitle: 'سورة التوبة — آية ٤٠'
    },
    {
      id: 'q10',
      categoryId: 'serenity',
      text: '﴿ أَلَا بِذِكْرِ اللَّهِ ==تَطْمَئِنُّ الْقُلُوبُ== ﴾',
      subtitle: 'سورة الرعد — آية ٢٨'
    },
    {
      id: 'q11',
      categoryId: 'serenity',
      text: '﴿ فَإِنَّ مَعَ الْعُسْرِ ==يُسْرًا== ۝ إِنَّ مَعَ الْعُسْرِ ==يُسْرًا== ﴾',
      subtitle: 'سورة الشرح — آية ٥-٦'
    },
    {
      id: 'q12',
      categoryId: 'serenity',
      text: 'اطمئنّي؛ فما قدّره الله لكِ ==سيأتيكِ في أوانه==، وما صرفه عنكِ كان ==لطفاً خفيّاً== لم تدركي حكمته بعد.'
    },

    // 4. خطوات النجاح والهدوء
    {
      id: 'q13',
      categoryId: 'steady-progress',
      text: 'الخطواتُ الصغيرةُ ==المستمرّة== تصنعُ مع الوقت ==إنجازاً عظيماً==؛ لا تستعجلي النتائج، وارفقي بنفسكِ في الطريق.'
    },
    {
      id: 'q14',
      categoryId: 'steady-progress',
      text: 'يكفيكِ اليوم أن تنجزي ==خطوةً واحدةً صادقة==؛ فالتقدّم الهادئ ==أدومُ أثراً== من الاندفاع المرهق.'
    },
    {
      id: 'q15',
      categoryId: 'steady-progress',
      text: 'امنحي نفسكِ ==حقّ الراحة== دون شعورٍ بالتقصير؛ فاستعادةُ الهدوء جزءٌ أصيلٌ من ==القدرة على الاستمرار==.'
    },
    {
      id: 'q16',
      categoryId: 'steady-progress',
      text: 'كلُّ تجربةٍ مررتِ بها أضافت لكِ ==وعياً أعمق==، وجعلت خطواتكِ القادمة ==أكثر ثباتاً واتزاناً==.'
    },
    {
      id: 'q17',
      categoryId: 'steady-progress',
      text: 'أَرْجُو لِجُهْدٍ قَاصِرٍ أَنْ يُرْتَضَى .. فَمَقَامُ قَدْرِكِ ==فَوْقَ كُلِّ سَمَاءِ==\nمَا كَانَ هَذَا الصَّرْحُ يَبْلُغُ قَدْرَكُمْ .. فَعُلَاكِ أَسْمَى ==مِنْ صَدَى الإِطْرَاءِ==\nكَمْ مِنْ ضُغُوطٍ قَدْ مَرَرْتِ بِثِقْلِهَا .. فَعَبَرْتِهَا ==بِثَبَاتِ أَهْلِ إِبَاءِ==\nدَعَوَاتُ قَلْبِي أَنْ تَكُونِي دَائِمًا .. فِي صِحَّةٍ ==وَسَكِينَةٍ وَصَفَاءِ==\nلَا تَرْهَبِي دَرْسًا وَلَا سَبْقًا أَتَى .. فَلَأَنْتِ ==أَعْلَى قِمَّةً== بِعَطَاءِ\nيَا رَوْعَةَ الكَلِمَاتِ حِينَ تَحَدَّثَتْ .. قَدْ غَارَ حُسْنٌ ==مِنْ بَرِيقِ ذَكَاءِ==\nلَا تَقْلَقِي ==يَا دُكْتُورَتِي== قَدْ نِلْتِهِ .. أُولَى اخْتِبَارَاتِ السِّبَاقِ ==بِضِيَاءِ=='
    }
  ];

  var UPLIFTING_STEMS = [
    'سكين', 'طمان', 'طمين', 'تطمين', 'راح', 'تقدير', 'احترام', 'قو', 'اسمي', 'ارفع',
    'عزيم', 'ثق', 'امل', 'نور', 'خير', 'لطف', 'شغف', 'نجاح', 'انجاز', 'سلام',
    'هدوء', 'ثبات', 'اصرار', 'برك', 'توفيق', 'فرح', 'سعاد', 'امتنان', 'تستحق',
    'قادر', 'الله', 'معنا', 'يسر', 'قلب', 'قلوب', 'بال', 'مكان', 'حلم', 'خطو',
    'اثر', 'قيم', 'عافي', 'جميل', 'طيب', 'صواب', 'صفاء', 'نضج', 'وعي', 'اتزان',
    'احباط', 'مقدار', 'قدر', 'ثمر'
  ];

  var ARABIC_STOPWORDS = {
    'في': true, 'من': true, 'علي': true, 'الي': true, 'عن': true, 'ان': true,
    'لا': true, 'ما': true, 'لم': true, 'لن': true, 'قد': true, 'مع': true,
    'كل': true, 'هذا': true, 'هذه': true, 'ذلك': true, 'تلك': true, 'التي': true,
    'الذي': true, 'هو': true, 'هي': true, 'انت': true, 'انتي': true, 'او': true,
    'ثم': true, 'بل': true, 'لكن': true, 'حتي': true, 'اذا': true, 'لو': true,
    'كان': true, 'كانت': true, 'يكون': true, 'تكون': true
  };

  var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  // DOM References
  var dom = {
    winWindow: document.getElementById('win-window'),
    tabs: Array.prototype.slice.call(document.querySelectorAll('.win-tab')),
    panels: {
      contents: document.getElementById('panel-contents'),
      write: document.getElementById('panel-write'),
      library: document.getElementById('panel-library')
    },
    btnAbout: document.getElementById('btn-about'),
    btnMinimize: document.getElementById('btn-minimize'),
    btnMaximize: document.getElementById('btn-maximize'),
    btnClose: document.getElementById('btn-close'),

    readingViewport: document.getElementById('reading-viewport'),
    quoteStage: document.getElementById('quote-stage'),
    quoteText: document.getElementById('quote-text'),
    quoteMeta: document.getElementById('quote-meta'),
    paginationDots: document.getElementById('pagination-dots'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),

    btnHighlight: document.getElementById('btn-highlight'),
    btnSmartHighlight: document.getElementById('btn-smart-highlight'),
    btnClearMarks: document.getElementById('btn-clear-marks'),
    noteInput: document.getElementById('note-input'),
    notePreviewText: document.getElementById('note-preview-text'),
    btnSaveNote: document.getElementById('btn-save-note'),
    btnOpenDraft: document.getElementById('btn-open-draft'),
    btnNewNote: document.getElementById('btn-new-note'),
    notesCountBadge: document.getElementById('notes-count-badge'),
    notesList: document.getElementById('notes-list'),

    searchInput: document.getElementById('search-input'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    btnSurprise: document.getElementById('btn-surprise'),
    searchMeta: document.getElementById('search-meta'),
    libraryTree: document.getElementById('library-tree'),

    btnSuggest: document.getElementById('btn-suggest'),
    btnExportPng: document.getElementById('btn-export-png'),
    btnCopy: document.getElementById('btn-copy'),

    statusMessage: document.getElementById('status-message'),
    statusCounter: document.getElementById('status-counter'),

    aboutBackdrop: document.getElementById('about-backdrop'),
    btnAboutClose: document.getElementById('btn-about-close'),
    btnAboutOk: document.getElementById('btn-about-ok')
  };

  // Application State
  var state = {
    activeTab: 'contents',
    activeIndex: 0,
    personalNotes: [],
    draft: {
      text: '',
      autoHighlight: false,
      editingId: null
    },
    lastSelection: { start: 0, end: 0 },
    searchQuery: '',
    expandedCategories: {
      'self-worth': true,
      'passion-place': true,
      'serenity': true,
      'steady-progress': true,
      'personal-notes': true
    },
    confirmDeleteId: null,
    statusTimerId: null,
    transitionTimerId: null
  };

  // Storage Helpers
  function storageGet(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage quota or private browsing errors gracefully
    }
  }

  // Arabic & Text Utilities
  function toArabicDigits(value) {
    return String(value).replace(/\d/g, function (d) {
      return ARABIC_DIGITS[Number(d)];
    });
  }

  function normalizeArabic(str) {
    return String(str || '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .toLowerCase();
  }

  function stripHighlightSyntax(raw) {
    return String(raw || '').replace(/==([^=\n]*?)==/g, '$1').replace(/==/g, '');
  }

  function isUpliftingWord(rawWord) {
    var clean = normalizeArabic(rawWord).replace(/[^\u0621-\u064Aa-z0-9]/g, '');
    if (clean.length < 2 || ARABIC_STOPWORDS[clean]) {
      return false;
    }
    var stripped = clean.replace(/^ال/, '');
    for (var i = 0; i < UPLIFTING_STEMS.length; i++) {
      var stem = UPLIFTING_STEMS[i];
      if (clean.indexOf(stem) !== -1 || stripped.indexOf(stem) !== -1) {
        return true;
      }
    }
    return false;
  }

  function applySmartAutoHighlight(raw) {
    var text = String(raw || '');
    if (/==[^=\n][^=]*?==/.test(text)) {
      return text;
    }
    var lines = text.split('\n');
    var processedLines = lines.map(function (line) {
      var tokens = line.split(/(\s+)/);
      var matchFlags = tokens.map(function (tok) {
        if (!tok || /^\s+$/.test(tok)) {
          return false;
        }
        return isUpliftingWord(tok);
      });

      var hasAnyMatch = matchFlags.some(Boolean);
      if (!hasAnyMatch) {
        // Fallback: highlight up to 2 meaningful longest words if sentence has >= 3 words
        var wordIndices = [];
        tokens.forEach(function (tok, idx) {
          var clean = normalizeArabic(tok).replace(/[^\u0621-\u064Aa-z0-9]/g, '');
          if (clean.length >= 3 && !ARABIC_STOPWORDS[clean]) {
            wordIndices.push({ idx: idx, len: clean.length });
          }
        });
        if (wordIndices.length >= 2) {
          wordIndices.sort(function (a, b) {
            return b.len - a.len;
          });
          matchFlags[wordIndices[0].idx] = true;
          if (wordIndices.length >= 4) {
            matchFlags[wordIndices[1].idx] = true;
          }
        }
      }

      // Group adjacent highlighted words across single whitespace
      var out = '';
      var i = 0;
      while (i < tokens.length) {
        if (matchFlags[i]) {
          var end = i;
          while (
            end + 2 < tokens.length &&
            /^\s+$/.test(tokens[end + 1]) &&
            matchFlags[end + 2]
          ) {
            end += 2;
          }
          var phrase = tokens.slice(i, end + 1).join('');
          out += '==' + phrase + '==';
          i = end + 1;
        } else {
          out += tokens[i];
          i += 1;
        }
      }
      return out;
    });
    return processedLines.join('\n');
  }

  function parseHighlightedSegments(raw, useSmartAuto) {
    var source = useSmartAuto ? applySmartAutoHighlight(raw) : String(raw || '');
    var segments = [];
    var regex = /==([^=\n][^=]*?)==/g;
    var lastIdx = 0;
    var match;

    while ((match = regex.exec(source)) !== null) {
      if (match.index > lastIdx) {
        segments.push({ text: source.slice(lastIdx, match.index), highlighted: false });
      }
      segments.push({ text: match[1], highlighted: true });
      lastIdx = regex.lastIndex;
    }

    if (lastIdx < source.length) {
      segments.push({ text: source.slice(lastIdx), highlighted: false });
    }
    return segments;
  }

  function appendMultilineText(container, text) {
    var parts = String(text).split('\n');
    for (var i = 0; i < parts.length; i++) {
      if (i > 0) {
        container.appendChild(document.createElement('br'));
      }
      if (parts[i]) {
        container.appendChild(document.createTextNode(parts[i]));
      }
    }
  }

  function renderSegmentsIntoElement(el, segments) {
    el.textContent = '';
    segments.forEach(function (seg) {
      if (!seg.text) {
        return;
      }
      if (seg.highlighted) {
        var mark = document.createElement('mark');
        appendMultilineText(mark, seg.text);
        el.appendChild(mark);
      } else {
        appendMultilineText(el, seg.text);
      }
    });
  }

  function formatArabicDate(timestamp) {
    try {
      return new Intl.DateTimeFormat('ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(new Date(timestamp));
    } catch (err) {
      return '';
    }
  }

  // Deck Assembly
  function getCategoryTitle(categoryId) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === categoryId) {
        return CATEGORIES[i].title;
      }
    }
    return '';
  }

  function getDeck() {
    var curated = CURATED_QUOTES.map(function (q) {
      return {
        id: q.id,
        categoryId: q.categoryId,
        text: q.text,
        autoHighlight: false,
        meta: q.subtitle || getCategoryTitle(q.categoryId),
        isPersonal: false
      };
    });

    var personal = state.personalNotes.map(function (note) {
      return {
        id: note.id,
        categoryId: 'personal-notes',
        text: note.text,
        autoHighlight: Boolean(note.autoHighlight),
        meta: 'من دفتركِ الخاص',
        isPersonal: true
      };
    });

    return curated.concat(personal);
  }

  // Status Bar Updates
  function setStatus(message, sticky) {
    dom.statusMessage.textContent = message;
    if (state.statusTimerId) {
      window.clearTimeout(state.statusTimerId);
      state.statusTimerId = null;
    }
    if (!sticky) {
      state.statusTimerId = window.setTimeout(function () {
        dom.statusMessage.textContent = 'جاهز — مساحتكِ الهادئة بانتظاركِ';
        state.statusTimerId = null;
      }, 4200);
    }
  }

  // Tab Switching
  function switchTab(tabName) {
    if (!dom.panels[tabName]) {
      return;
    }
    state.activeTab = tabName;

    dom.tabs.forEach(function (tabBtn) {
      var isTarget = tabBtn.getAttribute('data-tab') === tabName;
      tabBtn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
      tabBtn.setAttribute('tabindex', isTarget ? '0' : '-1');
    });

    Object.keys(dom.panels).forEach(function (key) {
      var panel = dom.panels[key];
      if (key === tabName) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });

    if (tabName === 'library') {
      renderLibraryTree();
    } else if (tabName === 'write') {
      renderNotesList();
      updateLivePreview();
    }
  }

  // Tab 1: Reader & Carousel
  function applyDynamicQuoteScale(el, plainText) {
    el.classList.remove('quote-text--long', 'quote-text--xl');
    var len = plainText.trim().length;
    if (len > 220) {
      el.classList.add('quote-text--xl');
    } else if (len > 135) {
      el.classList.add('quote-text--long');
    }
  }

  function renderPaginationDots(total, activeIdx) {
    dom.paginationDots.textContent = '';
    var maxDots = 7;
    var start = 0;
    var end = total - 1;

    if (total > maxDots) {
      var half = Math.floor(maxDots / 2);
      start = activeIdx - half;
      end = activeIdx + half;
      if (start < 0) {
        start = 0;
        end = maxDots - 1;
      } else if (end >= total) {
        end = total - 1;
        start = total - maxDots;
      }
    }

    for (var i = start; i <= end; i++) {
      (function (idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dot-btn';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === activeIdx ? 'true' : 'false');
        btn.setAttribute('aria-label', 'الرسالة رقم ' + toArabicDigits(idx + 1));

        var dot = document.createElement('span');
        dot.className = 'dot-visual';
        btn.appendChild(dot);

        btn.addEventListener('click', function () {
          showCardAtIndex(idx, { animate: true });
        });

        dom.paginationDots.appendChild(btn);
      })(i);
    }
  }

  function paintCurrentCard(deck) {
    var item = deck[state.activeIndex];
    var plain = stripHighlightSyntax(item.text);
    applyDynamicQuoteScale(dom.quoteText, plain);

    var segments = parseHighlightedSegments(item.text, item.autoHighlight);
    renderSegmentsIntoElement(dom.quoteText, segments);
    dom.quoteMeta.textContent = item.meta || '';

    renderPaginationDots(deck.length, state.activeIndex);
    dom.statusCounter.textContent =
      toArabicDigits(state.activeIndex + 1) + ' / ' + toArabicDigits(deck.length);

    if (state.activeTab === 'library') {
      renderLibraryTree();
    }
  }

  function showCardAtIndex(index, options) {
    var deck = getDeck();
    if (!deck.length) {
      return;
    }
    var normalizedIndex = ((index % deck.length) + deck.length) % deck.length;
    state.activeIndex = normalizedIndex;

    if (state.transitionTimerId) {
      window.clearTimeout(state.transitionTimerId);
      state.transitionTimerId = null;
    }

    var shouldAnimate = options && options.animate;
    if (shouldAnimate) {
      dom.quoteStage.classList.add('is-transitioning');
      state.transitionTimerId = window.setTimeout(function () {
        paintCurrentCard(deck);
        dom.quoteStage.classList.remove('is-transitioning');
        state.transitionTimerId = null;
      }, 130);
    } else {
      dom.quoteStage.classList.remove('is-transitioning');
      paintCurrentCard(deck);
    }
  }

  function showRandomSuggestion() {
    var deck = getDeck();
    if (deck.length <= 1) {
      return;
    }
    var nextIdx = state.activeIndex;
    var guard = 0;
    while (nextIdx === state.activeIndex && guard < 12) {
      nextIdx = Math.floor(Math.random() * deck.length);
      guard += 1;
    }
    if (state.activeTab !== 'contents') {
      switchTab('contents');
    }
    showCardAtIndex(nextIdx, { animate: true });
    setStatus('تم اختيار رسالة جديدة لكِ ✨');
  }

  // Tab 2: Personal Notebook & Yellow Highlighter Studio
  function saveDraftToStorage() {
    storageSet(STORAGE_DRAFT_KEY, state.draft);
  }

  function saveNotesToStorage() {
    storageSet(STORAGE_NOTES_KEY, state.personalNotes);
  }

  function syncSelectionSnapshot() {
    if (document.activeElement === dom.noteInput) {
      state.lastSelection = {
        start: dom.noteInput.selectionStart || 0,
        end: dom.noteInput.selectionEnd || 0
      };
    }
  }

  function updateLivePreview() {
    var text = state.draft.text;
    if (!text.trim()) {
      dom.notePreviewText.textContent = '';
      var placeholder = document.createElement('span');
      placeholder.className = 'preview-placeholder';
      placeholder.textContent = 'ستظهر معاينة بطاقتكِ هنا بالتنسيق الأزرق والتظليل الأصفر...';
      dom.notePreviewText.appendChild(placeholder);
      return;
    }
    var segments = parseHighlightedSegments(text, state.draft.autoHighlight);
    renderSegmentsIntoElement(dom.notePreviewText, segments);
  }

  function syncSmartToggleButton() {
    dom.btnSmartHighlight.setAttribute(
      'aria-pressed',
      state.draft.autoHighlight ? 'true' : 'false'
    );
  }

  function toggleHighlightSelection() {
    var input = dom.noteInput;
    var val = input.value;
    var start = input.selectionStart;
    var end = input.selectionEnd;

    if (typeof start !== 'number' || typeof end !== 'number' || (start === end && state.lastSelection.end > state.lastSelection.start)) {
      if (state.lastSelection.end <= val.length) {
        start = state.lastSelection.start;
        end = state.lastSelection.end;
      }
    }

    // Empty textarea helper
    if (!val.trim()) {
      input.value = '==عبارتكِ المميزة==';
      state.draft.text = input.value;
      input.focus();
      input.setSelectionRange(2, input.value.length - 2);
      syncSelectionSnapshot();
      saveDraftToStorage();
      updateLivePreview();
      setStatus('اكتبي عبارتكِ داخل التظليل الأصفر 🖍️');
      return;
    }

    // Caret only: expand to the word under cursor if possible
    if (start === end) {
      var left = start;
      var right = end;
      while (left > 0 && !/\s/.test(val.charAt(left - 1))) {
        left -= 1;
      }
      while (right < val.length && !/\s/.test(val.charAt(right))) {
        right += 1;
      }
      if (right > left) {
        start = left;
        end = right;
      } else {
        setStatus('حدّدي الكلمات المطلوبة أولاً أو ضعيها بين ==كلمتين==');
        input.focus();
        return;
      }
    }

    var before = val.slice(0, start);
    var selected = val.slice(start, end);
    var after = val.slice(end);
    var nextValue;
    var nextStart;
    var nextEnd;

    // Case 1: == sits just outside selection
    if (before.slice(-2) === '==' && after.slice(0, 2) === '==') {
      nextValue = before.slice(0, -2) + selected + after.slice(2);
      nextStart = start - 2;
      nextEnd = end - 2;
      setStatus('تمت إزالة التظليل عن النص المحدد');
    } else if (/^==[\s\S]*==$/.test(selected) && selected.length > 4) {
      // Case 2: selection includes surrounding ==...==
      var inner = selected.slice(2, -2);
      nextValue = before + inner + after;
      nextStart = start;
      nextEnd = start + inner.length;
      setStatus('تمت إزالة التظليل عن النص المحدد');
    } else {
      // Case 3: wrap selection cleanly in ==...== (removing stray == inside selection)
      var cleaned = selected.replace(/==/g, '');
      nextValue = before + '==' + cleaned + '==' + after;
      nextStart = start + 2;
      nextEnd = nextStart + cleaned.length;
      setStatus('تم تظليل الكلمات المختارة بالأصفر 🖍️');
    }

    input.value = nextValue;
    state.draft.text = nextValue;
    input.focus();
    input.setSelectionRange(nextStart, nextEnd);
    syncSelectionSnapshot();
    saveDraftToStorage();
    updateLivePreview();
  }

  function clearAllDraftMarks() {
    var cleaned = stripHighlightSyntax(dom.noteInput.value);
    dom.noteInput.value = cleaned;
    state.draft.text = cleaned;
    state.draft.autoHighlight = false;
    syncSmartToggleButton();
    saveDraftToStorage();
    updateLivePreview();
    setStatus('تمت إزالة علامات التظليل من المسودة');
  }

  function saveCurrentDraftNote() {
    var rawText = dom.noteInput.value.trim();
    if (!rawText) {
      setStatus('اكتبي عبارةً أولاً لحفظها في دفتركِ الخاص');
      dom.noteInput.focus();
      return null;
    }

    var now = Date.now();
    var savedNote = null;

    if (state.draft.editingId) {
      for (var i = 0; i < state.personalNotes.length; i++) {
        if (state.personalNotes[i].id === state.draft.editingId) {
          state.personalNotes[i].text = rawText;
          state.personalNotes[i].autoHighlight = state.draft.autoHighlight;
          state.personalNotes[i].updatedAt = now;
          savedNote = state.personalNotes[i];
          break;
        }
      }
    }

    if (!savedNote) {
      savedNote = {
        id: 'note_' + now,
        text: rawText,
        autoHighlight: state.draft.autoHighlight,
        createdAt: now,
        updatedAt: now
      };
      state.personalNotes.unshift(savedNote);
      state.draft.editingId = savedNote.id;
    }

    saveNotesToStorage();
    saveDraftToStorage();
    renderNotesList();
    paintCurrentCard(getDeck());
    setStatus('تم حفظ ملاحظتكِ في دفتركِ الخاص ✓');
    return savedNote;
  }

  function openNoteInReaderById(noteId) {
    var deck = getDeck();
    for (var i = 0; i < deck.length; i++) {
      if (deck[i].id === noteId) {
        switchTab('contents');
        showCardAtIndex(i, { animate: true });
        setStatus('تم عرض البطاقة المختارة');
        return;
      }
    }
  }

  function createMiniButton(label, onClick) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'win-btn win-btn--mini';
    btn.textContent = label;
    btn.addEventListener('click', onClick);
    return btn;
  }

  function renderNotesList() {
    var count = state.personalNotes.length;
    dom.notesCountBadge.textContent =
      toArabicDigits(count) + (count === 1 ? ' ملاحظة' : ' ملاحظات');

    dom.notesList.textContent = '';

    if (count === 0) {
      var empty = document.createElement('p');
      empty.className = 'notes-empty';
      empty.textContent = 'دفتركِ الخاص فارغٌ حالياً — اكتبي أول خاطرة في الأعلى واحفظيها لتظهر هنا.';
      dom.notesList.appendChild(empty);
      return;
    }

    state.personalNotes.forEach(function (note) {
      var card = document.createElement('article');
      card.className = 'note-card';

      var preview = document.createElement('div');
      preview.className = 'note-card-preview';
      renderSegmentsIntoElement(
        preview,
        parseHighlightedSegments(note.text, Boolean(note.autoHighlight))
      );
      card.appendChild(preview);

      var footer = document.createElement('div');
      footer.className = 'note-card-footer';

      var dateEl = document.createElement('span');
      dateEl.className = 'note-date';
      dateEl.textContent = formatArabicDate(note.updatedAt || note.createdAt);
      footer.appendChild(dateEl);

      var actions = document.createElement('div');
      actions.className = 'note-card-actions';

      if (state.confirmDeleteId === note.id) {
        var ask = document.createElement('span');
        ask.className = 'note-confirm-text';
        ask.textContent = 'تأكيد الحذف؟';
        actions.appendChild(ask);

        actions.appendChild(
          createMiniButton('نعم، احذف', function () {
            state.personalNotes = state.personalNotes.filter(function (n) {
              return n.id !== note.id;
            });
            if (state.draft.editingId === note.id) {
              state.draft.editingId = null;
              saveDraftToStorage();
            }
            state.confirmDeleteId = null;
            saveNotesToStorage();
            var deck = getDeck();
            if (state.activeIndex >= deck.length) {
              state.activeIndex = 0;
            }
            paintCurrentCard(deck);
            renderNotesList();
            setStatus('تم حذف الملاحظة من دفتركِ');
          })
        );

        actions.appendChild(
          createMiniButton('إلغاء', function () {
            state.confirmDeleteId = null;
            renderNotesList();
          })
        );
      } else {
        actions.appendChild(
          createMiniButton('عرض', function () {
            openNoteInReaderById(note.id);
          })
        );

        actions.appendChild(
          createMiniButton('تعديل', function () {
            state.draft.text = note.text;
            state.draft.autoHighlight = Boolean(note.autoHighlight);
            state.draft.editingId = note.id;
            dom.noteInput.value = note.text;
            syncSmartToggleButton();
            saveDraftToStorage();
            updateLivePreview();
            dom.noteInput.focus();
            setStatus('تم فتح الملاحظة للتعديل');
          })
        );

        actions.appendChild(
          createMiniButton('صورة', function () {
            exportCardAsPng({
              text: note.text,
              autoHighlight: Boolean(note.autoHighlight),
              meta: 'من دفتركِ الخاص'
            });
          })
        );

        actions.appendChild(
          createMiniButton('حذف', function () {
            state.confirmDeleteId = note.id;
            renderNotesList();
          })
        );
      }

      footer.appendChild(actions);
      card.appendChild(footer);
      dom.notesList.appendChild(card);
    });
  }

  // Tab 3: Curated Suggestions Tree & Live Search
  function createBookSvg(isOpen) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('tree-book-icon');

    var rects = isOpen
      ? [
          [1, 3, 6, 10, '#0d4ea6'],
          [9, 3, 6, 10, '#0d4ea6'],
          [2, 4, 5, 8, '#ffffff'],
          [9, 4, 5, 8, '#fff275'],
          [7, 4, 2, 9, '#808080'],
          [3, 6, 3, 1, '#0d4ea6'],
          [10, 6, 3, 1, '#0d4ea6']
        ]
      : [
          [3, 2, 10, 12, '#000080'],
          [4, 3, 8, 10, '#1084d0'],
          [5, 4, 6, 2, '#fff275'],
          [3, 12, 10, 2, '#ffffff']
        ];

    rects.forEach(function (r) {
      var rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', String(r[0]));
      rect.setAttribute('y', String(r[1]));
      rect.setAttribute('width', String(r[2]));
      rect.setAttribute('height', String(r[3]));
      rect.setAttribute('fill', r[4]);
      svg.appendChild(rect);
    });
    return svg;
  }

  function createPageSvg() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 14 14');
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('tree-page-icon');

    var rects = [
      [2, 1, 8, 12, '#808080'],
      [3, 2, 6, 10, '#ffffff'],
      [9, 2, 3, 3, '#dfdfdf'],
      [4, 4, 4, 1, '#0d4ea6'],
      [4, 6, 5, 1, '#0d4ea6'],
      [4, 8, 4, 1, '#0d4ea6']
    ];
    rects.forEach(function (r) {
      var rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', String(r[0]));
      rect.setAttribute('y', String(r[1]));
      rect.setAttribute('width', String(r[2]));
      rect.setAttribute('height', String(r[3]));
      rect.setAttribute('fill', r[4]);
      svg.appendChild(rect);
    });
    return svg;
  }

  function renderLibraryTree() {
    var deck = getDeck();
    var queryNorm = normalizeArabic(state.searchQuery.trim());
    var isSearching = queryNorm.length > 0;

    var groups = CATEGORIES.map(function (cat) {
      return {
        id: cat.id,
        title: cat.title,
        items: []
      };
    });

    if (state.personalNotes.length > 0) {
      groups.push({
        id: 'personal-notes',
        title: 'دفتركِ الخاص',
        items: []
      });
    }

    var groupMap = {};
    groups.forEach(function (g) {
      groupMap[g.id] = g;
    });

    var totalMatches = 0;
    deck.forEach(function (item, idx) {
      var grp = groupMap[item.categoryId];
      if (!grp) {
        return;
      }
      var plain = stripHighlightSyntax(item.text);
      var searchable = normalizeArabic(plain + ' ' + (item.meta || '') + ' ' + grp.title);
      if (!isSearching || searchable.indexOf(queryNorm) !== -1) {
        grp.items.push({ item: item, deckIndex: idx });
        totalMatches += 1;
      }
    });

    if (isSearching) {
      dom.searchMeta.textContent =
        totalMatches > 0
          ? 'نتائج البحث: ' + toArabicDigits(totalMatches) + ' رسالة'
          : 'لم يُعثر على رسالة مطابقة لبحثكِ';
    } else {
      dom.searchMeta.textContent =
        'إجمالي الرسائل المتاحة: ' + toArabicDigits(deck.length) + ' رسالة في ' + toArabicDigits(groups.length) + ' أقسام';
    }

    dom.libraryTree.textContent = '';

    var renderedAnyGroup = false;
    groups.forEach(function (grp) {
      if (isSearching && grp.items.length === 0) {
        return;
      }
      renderedAnyGroup = true;
      var isExpanded = isSearching || Boolean(state.expandedCategories[grp.id]);

      var groupWrap = document.createElement('div');
      groupWrap.className = 'tree-group';

      var catBtn = document.createElement('button');
      catBtn.type = 'button';
      catBtn.className = 'tree-category-btn';
      catBtn.setAttribute('role', 'treeitem');
      catBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');

      var toggleBox = document.createElement('span');
      toggleBox.className = 'tree-toggle-box';
      toggleBox.textContent = isExpanded ? '−' : '+';
      catBtn.appendChild(toggleBox);

      catBtn.appendChild(createBookSvg(isExpanded));

      var titleSpan = document.createElement('span');
      titleSpan.textContent = grp.title;
      catBtn.appendChild(titleSpan);

      var countSpan = document.createElement('span');
      countSpan.className = 'tree-cat-count';
      countSpan.textContent = '(' + toArabicDigits(grp.items.length) + ')';
      catBtn.appendChild(countSpan);

      catBtn.addEventListener('click', function () {
        if (!isSearching) {
          state.expandedCategories[grp.id] = !state.expandedCategories[grp.id];
          renderLibraryTree();
        }
      });

      groupWrap.appendChild(catBtn);

      if (isExpanded) {
        var childrenWrap = document.createElement('div');
        childrenWrap.className = 'tree-children';
        childrenWrap.setAttribute('role', 'group');

        grp.items.forEach(function (entry) {
          var itemBtn = document.createElement('button');
          itemBtn.type = 'button';
          itemBtn.className = 'tree-item';
          itemBtn.setAttribute('role', 'treeitem');
          if (entry.deckIndex === state.activeIndex) {
            itemBtn.classList.add('is-active');
          }

          itemBtn.appendChild(createPageSvg());

          var textSpan = document.createElement('span');
          textSpan.className = 'tree-item-text';
          renderSegmentsIntoElement(
            textSpan,
            parseHighlightedSegments(entry.item.text, entry.item.autoHighlight)
          );
          itemBtn.appendChild(textSpan);

          itemBtn.addEventListener('click', function () {
            switchTab('contents');
            showCardAtIndex(entry.deckIndex, { animate: true });
            setStatus('تم فتح الرسالة في شاشة القراءة');
          });

          childrenWrap.appendChild(itemBtn);
        });

        groupWrap.appendChild(childrenWrap);
      }

      dom.libraryTree.appendChild(groupWrap);
    });

    if (!renderedAnyGroup) {
      var emptyMsg = document.createElement('div');
      emptyMsg.className = 'tree-empty';
      emptyMsg.textContent = 'لا توجد رسائل مطابقة لكلمة البحث الحالية — جرّبي كلمةً أخرى أو اضغطي "فاجئني برسالة طيبة ✨".';
      dom.libraryTree.appendChild(emptyMsg);
    }
  }

  // Active Context Helper (Tab 2 live draft vs Tab 1 active card)
  function getActiveCardPayload() {
    if (state.activeTab === 'write' && dom.noteInput.value.trim()) {
      return {
        text: dom.noteInput.value.trim(),
        autoHighlight: state.draft.autoHighlight,
        meta: 'من دفتركِ الخاص'
      };
    }
    var deck = getDeck();
    return deck[state.activeIndex] || deck[0];
  }

  // Clipboard Copy
  function copyCurrentText() {
    var payload = getActiveCardPayload();
    var plainText = stripHighlightSyntax(payload.text).trim();
    if (!plainText) {
      setStatus('لا يوجد نص لنسخه حالياً');
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(plainText).then(
        function () {
          setStatus('تم نسخ النص إلى الحافظة بنجاح ✓');
        },
        function () {
          fallbackCopy(plainText);
        }
      );
    } else {
      fallbackCopy(plainText);
    }
  }

  function fallbackCopy(text) {
    try {
      var temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(temp);
      if (ok) {
        setStatus('تم نسخ النص إلى الحافظة بنجاح ✓');
      } else {
        setStatus('تعذّر النسخ التلقائي — يمكنكِ تحديد النص ونسخه يدوياً');
      }
    } catch (err) {
      setStatus('تعذّر النسخ التلقائي على هذا المتصفح');
    }
  }

  // HTML5 Canvas 1080x1080 PNG Card Exporter
  function drawRoundedRect(ctx, x, y, width, height, radius) {
    var r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function segmentsToWordTokens(segments) {
    var tokens = [];
    segments.forEach(function (seg) {
      var lines = seg.text.split('\n');
      for (var li = 0; li < lines.length; li++) {
        if (li > 0) {
          tokens.push({ newline: true });
        }
        var words = lines[li].split(/\s+/).filter(Boolean);
        words.forEach(function (word) {
          tokens.push({ text: word, highlighted: seg.highlighted });
        });
      }
    });
    return tokens;
  }

  function layoutCanvasLines(ctx, tokens, fontSize, maxWidth) {
    ctx.font = '700 ' + fontSize + 'px "Amiri", "Cairo", "Traditional Arabic", serif';
    ctx.direction = 'rtl';

    var lines = [];
    var currentWords = [];

    function flushLine() {
      if (!currentWords.length) {
        lines.push({ fullText: '', ranges: [] });
        return;
      }
      var fullText = '';
      var ranges = [];
      for (var i = 0; i < currentWords.length; i++) {
        var w = currentWords[i];
        if (i > 0) {
          var prevHighlighted = currentWords[i - 1].highlighted;
          var spaceStart = fullText.length;
          fullText += ' ';
          if (prevHighlighted && w.highlighted && ranges.length) {
            ranges[ranges.length - 1].end = fullText.length;
          }
          // keep range merge contiguous across highlighted words
          void spaceStart;
        }
        var startPos = fullText.length;
        fullText += w.text;
        var endPos = fullText.length;

        if (w.highlighted) {
          if (ranges.length && ranges[ranges.length - 1].end === startPos) {
            ranges[ranges.length - 1].end = endPos;
          } else {
            ranges.push({ start: startPos, end: endPos });
          }
        }
      }
      lines.push({ fullText: fullText, ranges: ranges });
      currentWords = [];
    }

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (tok.newline) {
        flushLine();
        continue;
      }
      var candidate = currentWords
        .map(function (item) {
          return item.text;
        })
        .concat(tok.text)
        .join(' ');
      if (currentWords.length > 0 && ctx.measureText(candidate).width > maxWidth) {
        flushLine();
      }
      currentWords.push(tok);
    }
    flushLine();

    return lines.filter(function (line, idx) {
      return line.fullText.length > 0 || (idx > 0 && idx < lines.length - 1);
    });
  }

  function exportCardAsPng(payload) {
    var item = payload || getActiveCardPayload();
    if (!item || !item.text || !item.text.trim()) {
      setStatus('لا يوجد نص لتصديره كصورة');
      return;
    }

    setStatus('جارٍ تجهيز البطاقة كصورة...', true);

    var fontWait = document.fonts ? document.fonts.ready : Promise.resolve();
    var fontLoadPromises = document.fonts && document.fonts.load
      ? Promise.allSettled([
          document.fonts.load('700 60px "Amiri"'),
          document.fonts.load('700 28px "Cairo"')
        ])
      : Promise.resolve();

    Promise.all([fontWait, fontLoadPromises])
      .then(function () {
        var size = 1080;
        var canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        var ctx = canvas.getContext('2d');
        if (!ctx) {
          setStatus('تعذّر إنشاء بطاقة الصورة على هذا المتصفح');
          return;
        }

        // 1. Classic Win95 Silver Outer Frame
        ctx.fillStyle = '#c0c0c0';
        ctx.fillRect(0, 0, size, size);

        // Outer outset bevel
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, 5);
        ctx.fillRect(0, 0, 5, size);
        ctx.fillStyle = '#dfdfdf';
        ctx.fillRect(5, 5, size - 10, 4);
        ctx.fillRect(5, 5, 4, size - 10);

        ctx.fillStyle = '#404040';
        ctx.fillRect(0, size - 5, size, 5);
        ctx.fillRect(size - 5, 0, 5, size);
        ctx.fillStyle = '#808080';
        ctx.fillRect(5, size - 9, size - 10, 4);
        ctx.fillRect(size - 9, 5, 4, size - 10);

        // 2. Inset Sunken White Viewport
        var pad = 28;
        var innerW = size - pad * 2;
        var innerH = size - pad * 2;

        // Sunken border around white viewport
        ctx.fillStyle = '#808080';
        ctx.fillRect(pad - 6, pad - 6, innerW + 12, innerH + 12);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(pad - 3, pad - 3, innerW + 9, innerH + 9);
        ctx.fillStyle = '#404040';
        ctx.fillRect(pad - 3, pad - 3, innerW + 3, 3);
        ctx.fillRect(pad - 3, pad - 3, 3, innerH + 3);
        ctx.fillStyle = '#dfdfdf';
        ctx.fillRect(pad, pad + innerH, innerW + 3, 3);
        ctx.fillRect(pad + innerW, pad, 3, innerH + 3);

        // White reading card surface
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(pad, pad, innerW, innerH);

        // 3. Measure & Wrap Quote Text
        var segments = parseHighlightedSegments(item.text, Boolean(item.autoHighlight));
        var tokens = segmentsToWordTokens(segments);
        var plainLen = stripHighlightSyntax(item.text).trim().length;

        var fontSize = 62;
        if (plainLen > 300) {
          fontSize = 36;
        } else if (plainLen > 210) {
          fontSize = 42;
        } else if (plainLen > 140) {
          fontSize = 48;
        } else if (plainLen > 85) {
          fontSize = 55;
        }

        var maxTextWidth = 860;
        var maxBlockHeight = 720;
        var lines = [];
        var lineHeight = 0;

        while (fontSize >= 30) {
          lines = layoutCanvasLines(ctx, tokens, fontSize, maxTextWidth);
          lineHeight = Math.round(fontSize * 1.78);
          if (lines.length * lineHeight <= maxBlockHeight) {
            break;
          }
          fontSize -= 3;
        }

        var totalTextHeight = lines.length * lineHeight;
        var centerAreaY = item.meta ? 505 : 530;
        var firstLineY = centerAreaY - totalTextHeight / 2 + lineHeight / 2;

        // 4. Pass 1 — Yellow Marker Highlight Rectangles
        ctx.font = '700 ' + fontSize + 'px "Amiri", "Cairo", "Traditional Arabic", serif';
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';

        var markerPadX = Math.round(fontSize * 0.22);
        var markerTopOffset = Math.round(fontSize * 0.56);
        var markerHeight = Math.round(fontSize * 1.18);

        for (var li = 0; li < lines.length; li++) {
          var line = lines[li];
          if (!line.fullText) {
            continue;
          }
          var lineY = firstLineY + li * lineHeight;
          var lineWidth = ctx.measureText(line.fullText).width;
          var rightEdge = size / 2 + lineWidth / 2;

          for (var ri = 0; ri < line.ranges.length; ri++) {
            var range = line.ranges[ri];
            var distStart = ctx.measureText(line.fullText.slice(0, range.start)).width;
            var distEnd = ctx.measureText(line.fullText.slice(0, range.end)).width;
            var rectWidth = Math.max(distEnd - distStart, fontSize * 0.35) + markerPadX * 2;
            var rectX = rightEdge - distEnd - markerPadX;
            var rectY = lineY - markerTopOffset;

            ctx.save();
            ctx.fillStyle = '#fff275';
            ctx.shadowColor = 'rgba(255, 242, 117, 0.72)';
            ctx.shadowBlur = 12;
            drawRoundedRect(ctx, rectX, rectY, rectWidth, markerHeight, 10);
            ctx.fill();
            ctx.restore();
          }
        }

        // 5. Pass 2 — Royal-Blue Arabic Quote Text
        ctx.fillStyle = '#0d4ea6';
        ctx.font = '700 ' + fontSize + 'px "Amiri", "Cairo", "Traditional Arabic", serif';
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';

        for (var lj = 0; lj < lines.length; lj++) {
          var textLine = lines[lj];
          if (!textLine.fullText) {
            continue;
          }
          var yPos = firstLineY + lj * lineHeight;
          var fullW = ctx.measureText(textLine.fullText).width;
          var rEdge = size / 2 + fullW / 2;
          ctx.fillText(textLine.fullText, rEdge, yPos);
        }

        // 6. Subtle Meta Label & Quiet Signature
        if (item.meta) {
          ctx.fillStyle = '#5c789e';
          ctx.font = '600 25px "Cairo", "Tahoma", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(item.meta, size / 2, firstLineY + totalTextHeight - lineHeight / 2 + 64);
        }

        ctx.fillStyle = '#8da3c2';
        ctx.font = '600 21px "Cairo", "Tahoma", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✦ مفكرة السكينة والتقدير ✦', size / 2, size - 68);

        var fileName = 'sakina-card-' + Date.now() + '.png';
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (!blob) {
              triggerDataUrlDownload(canvas, fileName);
              return;
            }
            var url = URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.setTimeout(function () {
              URL.revokeObjectURL(url);
            }, 1500);
            setStatus('تم حفظ البطاقة كصورة PNG بنجاح ✓');
          }, 'image/png');
        } else {
          triggerDataUrlDownload(canvas, fileName);
        }
      })
      .catch(function () {
        setStatus('حدث خطأ أثناء تجهيز الصورة — يرجى المحاولة مرةً أخرى');
      });
  }

  function triggerDataUrlDownload(canvas, fileName) {
    try {
      var dataUrl = canvas.toDataURL('image/png');
      var link = document.createElement('a');
      link.href = dataUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatus('تم حفظ البطاقة كصورة PNG بنجاح ✓');
    } catch (err) {
      setStatus('تعذّر تنزيل الصورة على هذا المتصفح');
    }
  }

  // About Modal Management
  function openAboutModal() {
    dom.aboutBackdrop.removeAttribute('hidden');
    dom.btnAboutOk.focus();
  }

  function closeAboutModal() {
    dom.aboutBackdrop.setAttribute('hidden', '');
    dom.btnAbout.focus();
  }

  // Event Wiring
  function bindEvents() {
    // Tabs click & RTL keyboard navigation
    dom.tabs.forEach(function (tabBtn, idx) {
      tabBtn.addEventListener('click', function () {
        switchTab(tabBtn.getAttribute('data-tab'));
      });

      tabBtn.addEventListener('keydown', function (e) {
        var nextIdx = null;
        if (e.key === 'ArrowLeft') {
          nextIdx = (idx + 1) % dom.tabs.length;
        } else if (e.key === 'ArrowRight') {
          nextIdx = (idx - 1 + dom.tabs.length) % dom.tabs.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = dom.tabs.length - 1;
        }
        if (nextIdx !== null) {
          e.preventDefault();
          var targetTab = dom.tabs[nextIdx];
          switchTab(targetTab.getAttribute('data-tab'));
          targetTab.focus();
        }
      });
    });

    // Titlebar controls
    dom.btnAbout.addEventListener('click', openAboutModal);
    dom.btnAboutClose.addEventListener('click', closeAboutModal);
    dom.btnAboutOk.addEventListener('click', closeAboutModal);
    dom.aboutBackdrop.addEventListener('click', function (e) {
      if (e.target === dom.aboutBackdrop) {
        closeAboutModal();
      }
    });

    dom.btnMinimize.addEventListener('click', function () {
      setStatus('المفكرة تبقى هادئةً ومستعدةً لكِ دائماً');
    });

    dom.btnMaximize.addEventListener('click', function () {
      dom.winWindow.classList.toggle('win-window--wide');
      setStatus(
        dom.winWindow.classList.contains('win-window--wide')
          ? 'تم توسيع نافذة القراءة'
          : 'تمت استعادة الحجم الكلاسيكي للنافذة'
      );
    });

    dom.btnClose.addEventListener('click', function () {
      setStatus('هذه المساحة تبقى مفتوحةً لكِ متى أردتِ العودة');
    });

    // Tab 1 Reader Interactions
    dom.btnPrev.addEventListener('click', function () {
      showCardAtIndex(state.activeIndex - 1, { animate: true });
    });

    dom.btnNext.addEventListener('click', function () {
      showCardAtIndex(state.activeIndex + 1, { animate: true });
    });

    var touchState = { startX: 0, startY: 0, swiped: false };

    dom.readingViewport.addEventListener(
      'touchstart',
      function (e) {
        if (e.touches.length === 1) {
          touchState.startX = e.touches[0].clientX;
          touchState.startY = e.touches[0].clientY;
          touchState.swiped = false;
        }
      },
      { passive: true }
    );

    dom.readingViewport.addEventListener(
      'touchend',
      function (e) {
        if (e.changedTouches.length !== 1) {
          return;
        }
        var dx = e.changedTouches[0].clientX - touchState.startX;
        var dy = e.changedTouches[0].clientY - touchState.startY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          touchState.swiped = true;
          if (dx > 0) {
            showCardAtIndex(state.activeIndex + 1, { animate: true });
          } else {
            showCardAtIndex(state.activeIndex - 1, { animate: true });
          }
        }
      },
      { passive: true }
    );

    dom.readingViewport.addEventListener('click', function () {
      if (touchState.swiped) {
        touchState.swiped = false;
        return;
      }
      var sel = window.getSelection ? window.getSelection().toString().trim() : '';
      if (sel.length > 0) {
        return;
      }
      showCardAtIndex(state.activeIndex + 1, { animate: true });
    });

    dom.readingViewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        showCardAtIndex(state.activeIndex + 1, { animate: true });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showCardAtIndex(state.activeIndex - 1, { animate: true });
      }
    });

    // Tab 2 Editor & Highlighter Events
    ['select', 'keyup', 'mouseup', 'touchend'].forEach(function (evtName) {
      dom.noteInput.addEventListener(evtName, syncSelectionSnapshot);
    });
    document.addEventListener('selectionchange', syncSelectionSnapshot);

    // Keep textarea selection intact when tapping toolbar buttons
    [dom.btnHighlight, dom.btnClearMarks].forEach(function (btn) {
      btn.addEventListener('mousedown', function (e) {
        e.preventDefault();
      });
    });

    dom.btnHighlight.addEventListener('click', toggleHighlightSelection);

    dom.btnSmartHighlight.addEventListener('click', function () {
      state.draft.autoHighlight = !state.draft.autoHighlight;
      syncSmartToggleButton();
      saveDraftToStorage();
      updateLivePreview();
      setStatus(
        state.draft.autoHighlight
          ? 'تم تفعيل التظليل التلقائي الذكي ✓'
          : 'تم إيقاف التظليل التلقائي الذكي'
      );
    });

    dom.btnClearMarks.addEventListener('click', clearAllDraftMarks);

    dom.noteInput.addEventListener('input', function () {
      state.draft.text = dom.noteInput.value;
      saveDraftToStorage();
      updateLivePreview();
    });

    dom.btnSaveNote.addEventListener('click', function () {
      saveCurrentDraftNote();
    });

    dom.btnOpenDraft.addEventListener('click', function () {
      if (!dom.noteInput.value.trim()) {
        setStatus('اكتبي عبارةً أولاً لعرضها في الشاشة الرئيسية');
        dom.noteInput.focus();
        return;
      }
      var saved = saveCurrentDraftNote();
      if (saved) {
        openNoteInReaderById(saved.id);
      }
    });

    dom.btnNewNote.addEventListener('click', function () {
      state.draft.text = '';
      state.draft.editingId = null;
      dom.noteInput.value = '';
      saveDraftToStorage();
      updateLivePreview();
      dom.noteInput.focus();
      setStatus('مسودة جديدة جاهزة للكتابة');
    });

    // Tab 3 Search & Surprise
    dom.searchInput.addEventListener('input', function () {
      state.searchQuery = dom.searchInput.value;
      if (state.searchQuery.trim()) {
        dom.btnClearSearch.removeAttribute('hidden');
      } else {
        dom.btnClearSearch.setAttribute('hidden', '');
      }
      renderLibraryTree();
    });

    dom.btnClearSearch.addEventListener('click', function () {
      state.searchQuery = '';
      dom.searchInput.value = '';
      dom.btnClearSearch.setAttribute('hidden', '');
      renderLibraryTree();
      dom.searchInput.focus();
    });

    dom.btnSurprise.addEventListener('click', showRandomSuggestion);

    // Bottom Dialog Buttons
    dom.btnSuggest.addEventListener('click', showRandomSuggestion);
    dom.btnExportPng.addEventListener('click', function () {
      exportCardAsPng(getActiveCardPayload());
    });
    dom.btnCopy.addEventListener('click', copyCurrentText);

    // Global Escape for Modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !dom.aboutBackdrop.hasAttribute('hidden')) {
        closeAboutModal();
      }
    });
  }

  // Initialization
  function init() {
    var storedNotes = storageGet(STORAGE_NOTES_KEY, []);
    if (Array.isArray(storedNotes)) {
      state.personalNotes = storedNotes.filter(function (n) {
        return n && typeof n.text === 'string' && n.text.trim().length > 0;
      });
    }

    var storedDraft = storageGet(STORAGE_DRAFT_KEY, null);
    if (storedDraft && typeof storedDraft === 'object') {
      state.draft.text = typeof storedDraft.text === 'string' ? storedDraft.text : '';
      state.draft.autoHighlight = Boolean(storedDraft.autoHighlight);
      state.draft.editingId = typeof storedDraft.editingId === 'string' ? storedDraft.editingId : null;
    }

    dom.noteInput.value = state.draft.text;
    syncSmartToggleButton();
    updateLivePreview();
    renderNotesList();
    showCardAtIndex(0, { animate: false });
    bindEvents();
  }

  init();
})();
