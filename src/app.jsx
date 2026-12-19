const { useState, useMemo, useEffect, useLayoutEffect, useRef, useCallback } = React;

/* ─── STORAGE & VALIDATION HELPERS ─── */
const CUSTOM_LINKS_STORAGE_KEY = 'medvault-custom-links';
const BOOKMARKS_STORAGE_KEY = 'medvault-bookmarks';
const VIEW_MODE_STORAGE_KEY = 'medvault-view-mode';
const THEME_STORAGE_KEY = 'medvault-theme';
const UI_VERSION_STORAGE_KEY = 'medvault-ui';

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function isValidHttpUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname;
    if (!host || !host.includes('.') || host === '...' || host.includes('..')) return false;
    return true;
  } catch {
    return false;
  }
}

function topicHasNotes(topic) {
  return isValidHttpUrl(topic.gdoc) || isValidHttpUrl(topic.nlm) || isValidHttpUrl(topic.slide);
}

function fuzzyMatch(text, query) {
  if (!query) return true;
  const hay = text.toLowerCase();
  const needle = query.toLowerCase();
  if (hay.includes(needle)) return true;
  let qi = 0;
  for (let i = 0; i < hay.length && qi < needle.length; i++) {
    if (hay[i] === needle[qi]) qi++;
  }
  return qi === needle.length;
}

function highlightText(text, query) {
  const q = (query || '').trim();
  if (!q || !text) return text;
  const lowerText = text.toLowerCase();
  const lowerQuery = q.toLowerCase();
  if (!lowerText.includes(lowerQuery)) return text;

  const parts = [];
  let start = 0;
  let matchIdx = lowerText.indexOf(lowerQuery, start);
  let keyIdx = 0;
  while (matchIdx !== -1) {
    if (matchIdx > start) {
      parts.push(text.slice(start, matchIdx));
    }
    parts.push(
      <mark key={`m-${keyIdx++}`} className="search-mark">
        {text.slice(matchIdx, matchIdx + q.length)}
      </mark>
    );
    start = matchIdx + q.length;
    matchIdx = lowerText.indexOf(lowerQuery, start);
  }
  if (start < text.length) {
    parts.push(text.slice(start));
  }
  return parts;
}

function loadInitialLectureData() {
  const base = typeof initialData !== 'undefined' ? initialData : [];
  let savedLinks = {};
  try {
    const raw = safeGetStorage(CUSTOM_LINKS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') savedLinks = parsed;
    }
  } catch {
    savedLinks = {};
  }
  return base.map(subj => ({
    ...subj,
    sections: subj.sections.map(sec => ({
      ...sec,
      topics: sec.topics.map(topic => {
        const customG = savedLinks[`${topic.id}:gdoc`];
        const customN = savedLinks[`${topic.id}:nlm`];
        const customS = savedLinks[`${topic.id}:slide`];
        if (!customG && !customN && !customS) return { ...topic };
        return {
          ...topic,
          ...(isValidHttpUrl(customG) ? { gdoc: customG } : {}),
          ...(isValidHttpUrl(customN) ? { nlm: customN } : {}),
          ...(isValidHttpUrl(customS) ? { slide: customS } : {}),
        };
      })
    }))
  }));
}

function loadInitialBookmarks() {
  try {
    const raw = safeGetStorage(BOOKMARKS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter(id => typeof id === 'string'));
    }
  } catch {
    // Ignore malformed bookmarks
  }
  return new Set();
}

function prefersReducedMotion() {
  try {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch {
    return false;
  }
}

/* ─── SUBJECT METADATA ─── */
const SUBJECT_META = {
  "Anatomical Pathology": { key: "ap", navLabel: "Anatomical", display: "Anatomical pathology" },
  "Chemical Pathology":   { key: "cp", navLabel: "Chemical", display: "Chemical pathology" },
  "Haematology":          { key: "haem", navLabel: "Haematology", display: "Haematology" },
  "Medical Microbiology": { key: "micro", navLabel: "Microbiology", display: "Medical microbiology" },
  "Pharmacology":         { key: "pharm", navLabel: "Pharmacology", display: "Pharmacology" },
};

const getSubjectMeta = (name) =>
  SUBJECT_META[name] || { key: "ap", navLabel: name, display: name };

const makeSectionAnchor = (subject, instructor) =>
  'sec-' + (subject + '-' + instructor).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ─── SVG ICONS ─── */
const Icon = ({ children, size = 16, className = "", fill = "none" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const IconSearch = (p) => <Icon {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></Icon>;
const IconX = (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Icon>;
const IconArrowUp = (p) => <Icon {...p}><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></Icon>;
const IconBookmark = ({ filled, ...p }) => <Icon {...p} fill={filled ? "currentColor" : "none"}><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></Icon>;

/* ─── THEME HOOK (System preference + manual override) ─── */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    let mq;
    try {
      mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    } catch {
      mq = null;
    }
    if (!mq || !mq.addEventListener) return;
    const onSystemChange = (e) => {
      const saved = safeGetStorage(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return;
      const next = e.matches ? 'dark' : 'light';
      setTheme(next);
      document.documentElement.setAttribute('data-theme', next);
      document.querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', next === 'dark' ? '#15171A' : '#F6F5F1');
    };
    mq.addEventListener('change', onSystemChange);
    return () => mq.removeEventListener('change', onSystemChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      safeSetStorage(THEME_STORAGE_KEY, next);
      document.querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', next === 'dark' ? '#15171A' : '#F6F5F1');
      return next;
    });
  }, []);

  return { theme, toggle };
}

/* ─── EASTER EGG HOOK ─── */
function useEasterEggs() {
  const [easterEggFound, setEasterEggFound] = useState(false);

  useEffect(() => {
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let idx = 0;
    const handler = (e) => {
      const key = e.key.toLowerCase();
      if (key === konami[idx].toLowerCase()) {
        idx++;
        if (idx === konami.length) {
          setEasterEggFound(true);
          idx = 0;
        }
      } else if (idx === 2 && key === 'arrowup') {
        idx = 2;
      } else {
        idx = key === konami[0].toLowerCase() ? 1 : 0;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const clickCountRef = useRef(0);
  const clickTimeout = useRef(null);
  const handleLogoClick = useCallback(() => {
    clickCountRef.current += 1;
    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      clearTimeout(clickTimeout.current);
      setEasterEggFound(true);
      return;
    }
    clearTimeout(clickTimeout.current);
    clickTimeout.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 2000);
  }, []);

  useEffect(() => () => clearTimeout(clickTimeout.current), []);

  return { easterEggFound, setEasterEggFound, handleLogoClick };
}

/* ─── MODALS ─── */
function EasterEggModal({ onClose }) {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const closeTimer = useRef(null);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || isSent) return;
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch("https://formspree.io/f/xqeogvan", {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ Name: name.trim() || 'Anonymous', message: "I found the MedVault Easter Egg!" })
      });
      if (response.ok) {
        setIsSent(true);
        closeTimer.current = setTimeout(() => onClose(), 1500);
      } else {
        setErrorMsg('Could not send — please try again.');
      }
    } catch {
      setErrorMsg('Could not send — please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="easter-egg-title" className="modal-panel">
        <div className="modal-header">
          <h2 id="easter-egg-title" className="modal-title">Secret unlocked</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><IconX size={16} /></button>
        </div>
        <div className="modal-body">
          <p className="modal-desc">You found one of the hidden shortcuts. Optionally leave your name to send a note to the author.</p>
          <form onSubmit={handleSubmit} className="modal-stack">
            <input
              type="text"
              className="field-input"
              placeholder="Your name (optional)"
              value={name}
              onChange={e => { setName(e.target.value); if (errorMsg) setErrorMsg(''); }}
              disabled={isSubmitting || isSent}
            />
            {errorMsg && <p className="form-error" role="alert">{errorMsg}</p>}
            <div className="modal-actions">
              <button type="button" className="btn" onClick={onClose} disabled={isSubmitting}>Close</button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting || isSent}>
                {isSent ? 'Sent' : isSubmitting ? 'Sending…' : 'Send note'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function RequestUpdateModal({ onClose, showToast }) {
  const [name, setName] = useState('');
  const [reqType, setReqType] = useState('new_topic');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const closeTimer = useRef(null);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const reqTypes = [
    { value: 'new_topic', label: 'New topic' },
    { value: 'update_existing', label: 'Update topic' },
    { value: 'add_notebook', label: 'Add NotebookLM' },
    { value: 'report_issue', label: 'Report issue' },
    { value: 'other', label: 'Other feedback' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || isSubmitting || isSent) return;
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch("https://formspree.io/f/xqeogvan", {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          Name: name.trim() || 'Anonymous',
          type: reqTypes.find(r => r.value === reqType)?.label || reqType,
          message: message.trim(),
          source: 'MedVault Request Form'
        })
      });
      if (response.ok) {
        setIsSent(true);
        showToast('Request submitted');
        closeTimer.current = setTimeout(() => onClose(), 1200);
      } else {
        setErrorMsg('Could not submit request. Please try again.');
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="request-modal-title" className="modal-panel">
        <div className="modal-header">
          <h2 id="request-modal-title" className="modal-title">Send lecture notes or feedback</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><IconX size={16} /></button>
        </div>
        <div className="modal-body">
          {isSent ? (
            <div className="request-success">
              <h3 className="request-success-title">Request received</h3>
              <p className="request-success-text">Thank you — we will review it and update the archive.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="modal-stack">
              <p className="modal-desc">Have notes for a missing lecture, a NotebookLM link, or a correction? Share the details below.</p>
              <div>
                <label className="field-label" htmlFor="req-name">Your name <span className="field-optional">(optional)</span></label>
                <input
                  id="req-name"
                  type="text"
                  className="field-input"
                  placeholder="e.g. John"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <span className="field-label">Category</span>
                <div className="request-type-grid">
                  {reqTypes.map(rt => (
                    <button
                      key={rt.value}
                      type="button"
                      className={`request-type-btn ${reqType === rt.value ? 'active' : ''}`}
                      onClick={() => setReqType(rt.value)}
                      disabled={isSubmitting}
                    >
                      {rt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="req-message">Details or URL</label>
                <textarea
                  id="req-message"
                  className="request-textarea"
                  placeholder={reqType === 'new_topic' ? 'e.g. Haematology — Phlebotomy link: https://…' : 'Share the lecture title, URL, or issue…'}
                  value={message}
                  onChange={e => { setMessage(e.target.value); if (errorMsg) setErrorMsg(''); }}
                  disabled={isSubmitting}
                  rows={3}
                />
              </div>
              {errorMsg && <p className="form-error" role="alert">{errorMsg}</p>}
              <div className="modal-actions">
                <button type="button" className="btn" onClick={onClose} disabled={isSubmitting}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting || !message.trim()}>
                  {isSubmitting ? 'Sending…' : 'Submit'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── INITIAL URL STATE PARSER ─── */
function getInitialUrlState() {
  try {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    const partParam = params.get('part');
    const subjParam = params.get('subj');
    const notesParam = params.get('notes');
    const pinnedParam = params.get('pinned');
    const qParam = params.get('q') || '';

    let initialView = 'systems';
    if (viewParam === 'subjects' || viewParam === 'systems') {
      initialView = viewParam;
    } else if (partParam) {
      initialView = 'systems';
    } else if (subjParam) {
      initialView = 'subjects';
    } else {
      const savedView = safeGetStorage(VIEW_MODE_STORAGE_KEY);
      if (savedView === 'subjects' || savedView === 'systems') {
        initialView = savedView;
      }
    }

    let initialPart = 'part-1';
    if (partParam && /^[1-4]$/.test(partParam)) {
      initialPart = `part-${partParam}`;
    } else if (partParam && /^part-[1-4]$/.test(partParam)) {
      initialPart = partParam;
    }

    const baseData = typeof initialData !== 'undefined' ? initialData : [];
    let initialSubject = baseData[0]?.subject || 'Anatomical Pathology';
    if (subjParam) {
      const found = baseData.find(s => getSubjectMeta(s.subject).key === subjParam || s.subject === subjParam);
      if (found) initialSubject = found.subject;
    }

    return {
      viewMode: initialView,
      activePart: initialPart,
      activeSubject: initialSubject,
      withNotesOnly: notesParam === '1',
      onlyBookmarked: pinnedParam === '1',
      search: qParam,
    };
  } catch {
    return {
      viewMode: 'systems',
      activePart: 'part-1',
      activeSubject: 'Anatomical Pathology',
      withNotesOnly: false,
      onlyBookmarked: false,
      search: '',
    };
  }
}

/* ============================================
   MAIN APP
   ============================================ */
function App() {
  const initialUrl = useMemo(getInitialUrlState, []);
  const [data] = useState(loadInitialLectureData);
  const [viewMode, setViewMode] = useState(initialUrl.viewMode);
  const [activePart, setActivePart] = useState(initialUrl.activePart);
  const [activeSubject, setActiveSubject] = useState(initialUrl.activeSubject);
  const [searchTerm, setSearchTerm] = useState(initialUrl.search);
  const [debouncedSearch, setDebouncedSearch] = useState(initialUrl.search);
  const [withNotesOnly, setWithNotesOnly] = useState(initialUrl.withNotesOnly);
  const [bookmarkedIds, setBookmarkedIds] = useState(loadInitialBookmarks);
  const [onlyBookmarked, setOnlyBookmarked] = useState(initialUrl.onlyBookmarked);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(Boolean(initialUrl.search));
  const [activeAnchorId, setActiveAnchorId] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [apiCommits, setApiCommits] = useState([]);
  const [isLoadingCommits, setIsLoadingCommits] = useState(false);
  const [commitError, setCommitError] = useState(null);

  const searchRef = useRef(null);
  const navRef = useRef(null);
  const sidebarRef = useRef(null);
  const sidebarListRef = useRef(null);
  const commitsLoadedRef = useRef(false);
  const toastTimeout = useRef(null);
  const hasInteractedFilterRef = useRef(false);
  const jumpLockRef = useRef(null);

  const { theme, toggle: toggleTheme } = useTheme();
  const { easterEggFound, setEasterEggFound, handleLogoClick } = useEasterEggs();

  const showToast = useCallback((msg) => {
    setToast({ visible: true, message: msg });
    clearTimeout(toastTimeout.current);
    toastTimeout.current = setTimeout(() => setToast({ visible: false, message: '' }), 2600);
  }, []);

  useEffect(() => () => clearTimeout(toastTimeout.current), []);

  const queryTrimmed = debouncedSearch.trim();
  const isGlobalSearch = queryTrimmed.length > 0;

  // Scope accent colors synchronously before paint to avoid old-color flash
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (viewMode === 'subjects' && !isGlobalSearch) {
      root.dataset.subject = getSubjectMeta(activeSubject).key;
    } else {
      delete root.dataset.subject;
    }
  }, [viewMode, activeSubject, isGlobalSearch]);

  // Search debounce (150ms per spec)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim().toLowerCase() === 'liquidglass') {
        setEasterEggFound(true);
        setSearchTerm("");
        setDebouncedSearch("");
        return;
      }
      setDebouncedSearch(searchTerm);
    }, 150);
    return () => clearTimeout(timer);
  }, [searchTerm, setEasterEggFound]);

  // URL synchronization (?part=1&notes=1&q=haem etc.)
  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (viewMode === 'subjects') {
        params.set('view', 'subjects');
        params.set('subj', getSubjectMeta(activeSubject).key);
      } else {
        const num = activePart.replace('part-', '');
        if (num && num !== '1') params.set('part', num);
      }
      if (withNotesOnly) params.set('notes', '1');
      if (onlyBookmarked) params.set('pinned', '1');
      const trimmedQ = debouncedSearch.trim();
      if (trimmedQ) params.set('q', trimmedQ);

      const qs = params.toString();
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // Ignore history errors
    }
  }, [viewMode, activePart, activeSubject, withNotesOnly, onlyBookmarked, debouncedSearch]);

  // Keyboard shortcuts: / focuses search, Cmd/Ctrl+K focuses search, Escape closes modal or clears search
  useEffect(() => {
    const handler = (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      const isEditingField = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;

      if (e.key === '/' && !isEditingField && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setMobileSearchOpen(true);
        requestAnimationFrame(() => searchRef.current?.focus());
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMobileSearchOpen(true);
        requestAnimationFrame(() => searchRef.current?.focus());
        return;
      }

      if (e.key === 'Escape') {
        if (isChangelogOpen) {
          setIsChangelogOpen(false);
        } else if (isRequestOpen) {
          setIsRequestOpen(false);
        } else if (easterEggFound) {
          setEasterEggFound(false);
        } else if (document.activeElement === searchRef.current) {
          if (searchTerm) {
            setSearchTerm("");
            setDebouncedSearch("");
          } else {
            searchRef.current?.blur();
          }
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isChangelogOpen, isRequestOpen, easterEggFound, searchTerm, setEasterEggFound]);

  // GitHub changelog fetch
  useEffect(() => {
    if (!isChangelogOpen || commitsLoadedRef.current) return;
    const controller = new AbortController();
    setIsLoadingCommits(true);
    setCommitError(null);
    fetch('https://api.github.com/repos/veeohdi/lectures/commits?per_page=100', { signal: controller.signal })
      .then(r => {
        if (r.status === 403) throw new Error('rate_limit');
        if (!r.ok) throw new Error('fetch_failed');
        return r.json();
      })
      .then(commits => {
        const tag = "[UPDATE]";
        const fmt = commits
          .filter(c => c.commit.message.toUpperCase().includes(tag))
          .slice(0, 6)
          .map(c => ({
            sha: c.sha,
            date: new Date(c.commit.author.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            changes: c.commit.message.replace(/\[UPDATE\]/gi, '').split('\n').filter(l => l.trim()),
            url: c.html_url,
          }));
        commitsLoadedRef.current = true;
        setApiCommits(fmt);
        setIsLoadingCommits(false);
      })
      .catch(err => {
        if (err && err.name === 'AbortError') return;
        setCommitError(
          err && err.message === 'rate_limit'
            ? "GitHub API rate limit reached. Please try again later."
            : "Could not connect to GitHub."
        );
        setIsLoadingCommits(false);
      });
    return () => controller.abort();
  }, [isChangelogOpen]);

  const scrollToTop = useCallback(() => {
    if (window.scrollY > 16) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  const toggleBookmark = useCallback((topicId) => {
    let added = false;
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
        added = true;
      }
      safeSetStorage(BOOKMARKS_STORAGE_KEY, JSON.stringify(Array.from(next)));
      return next;
    });
    showToast(added ? 'Pinned for review' : 'Removed from pinned');
  }, [showToast]);

  const handleResourceClick = useCallback((type, title, id) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'open_resource', {
        resource_type: type,
        topic_title: title,
        topic_id: id,
        ui_version: 'new',
        view_mode: viewMode,
      });
    }
  }, [viewMode]);

  const handleSwitchToClassic = useCallback(() => {
    safeSetStorage(UI_VERSION_STORAGE_KEY, 'classic');
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.location.href = './classic.html';
    };
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'ui_switch', {
        from_ui: 'new',
        to_ui: 'classic',
        transport_type: 'beacon',
        event_callback: finish,
      });
      setTimeout(finish, 180);
    } else {
      finish();
    }
  }, []);

  // Hydrate 4 Parts and 42 Blocks from real data.js + studyBlocks.js
  const hydratedParts = useMemo(() => {
    const topicMap = new Map();
    data.forEach(subj => {
      const meta = getSubjectMeta(subj.subject);
      subj.sections.forEach(sec => {
        sec.topics.forEach(topic => {
          topicMap.set(topic.id, {
            topic,
            subject: subj.subject,
            subjectKey: meta.key,
            subjectDisplay: meta.display,
            instructor: sec.instructor,
            hasNotes: topicHasNotes(topic),
          });
        });
      });
    });

    const assignedIds = new Set();
    const curriculum = typeof studyCurriculum !== 'undefined' ? studyCurriculum : [];
    const parts = curriculum.map(part => {
      let partTotal = 0;
      let partCovered = 0;
      const presentSubjectsMap = new Map();

      const blocks = part.blocks.map(block => {
        const items = [];
        let coveredCount = 0;
        block.topicIds.forEach(id => {
          const found = topicMap.get(id);
          if (found) {
            assignedIds.add(id);
            items.push(found);
            if (found.hasNotes) coveredCount += 1;
            if (!presentSubjectsMap.has(found.subjectKey)) {
              presentSubjectsMap.set(found.subjectKey, {
                key: found.subjectKey,
                display: found.subjectDisplay,
              });
            }
          }
        });
        partTotal += items.length;
        partCovered += coveredCount;
        return {
          ...block,
          items,
          totalCount: items.length,
          coveredCount,
        };
      }).filter(block => block.items.length > 0);

      const subjectOrder = ['ap', 'cp', 'haem', 'micro', 'pharm'];
      const legendSubjects = subjectOrder
        .filter(k => presentSubjectsMap.has(k))
        .map(k => presentSubjectsMap.get(k));

      return {
        ...part,
        totalCount: partTotal,
        coveredCount: partCovered,
        legendSubjects,
        blocks,
      };
    }).filter(part => part.blocks.length > 0);

    const unassignedItems = [];
    topicMap.forEach((entry, id) => {
      if (!assignedIds.has(id)) unassignedItems.push(entry);
    });
    if (unassignedItems.length > 0) {
      const covered = unassignedItems.filter(i => i.hasNotes).length;
      parts.push({
        id: 'part-unassigned',
        eyebrow: 'Other',
        navLabel: 'Unassigned',
        title: 'Unassigned Topics',
        displayTitle: 'Unassigned topics',
        totalCount: unassignedItems.length,
        coveredCount: covered,
        legendSubjects: [],
        blocks: [{
          id: 'block-unassigned',
          number: null,
          title: 'Unassigned Topics',
          shortTitle: 'Unassigned topics',
          items: unassignedItems,
          totalCount: unassignedItems.length,
          coveredCount: covered,
        }],
      });
    }

    return parts;
  }, [data]);

  // Hydrate By Subject structure with matching fields & true counts
  const hydratedSubjects = useMemo(() => {
    return data.map(subj => {
      const meta = getSubjectMeta(subj.subject);
      let subjTotal = 0;
      let subjCovered = 0;
      const groups = subj.sections.map((sec, idx) => {
        let coveredCount = 0;
        const items = sec.topics.map(topic => {
          const hasNotes = topicHasNotes(topic);
          if (hasNotes) coveredCount += 1;
          return {
            topic,
            subject: subj.subject,
            subjectKey: meta.key,
            subjectDisplay: meta.display,
            instructor: sec.instructor,
            hasNotes,
          };
        });
        subjTotal += items.length;
        subjCovered += coveredCount;
        return {
          id: makeSectionAnchor(subj.subject, sec.instructor),
          number: idx + 1,
          title: sec.instructor,
          shortTitle: sec.instructor,
          items,
          totalCount: items.length,
          coveredCount,
        };
      }).filter(g => g.items.length > 0);

      return {
        id: meta.key,
        subject: subj.subject,
        eyebrow: 'Department',
        navLabel: meta.navLabel,
        displayTitle: subj.subject,
        legendSubjects: [{ key: meta.key, display: meta.display }],
        totalCount: subjTotal,
        coveredCount: subjCovered,
        groups,
      };
    });
  }, [data]);

  // Active collection (single Part in Systems mode, or single Department in Subjects mode)
  const activeCollection = useMemo(() => {
    if (viewMode === 'subjects') {
      const found = hydratedSubjects.find(s => s.subject === activeSubject) || hydratedSubjects[0];
      return found ? {
        mode: 'subjects',
        eyebrow: found.eyebrow,
        navLabel: found.navLabel,
        title: found.displayTitle,
        sidebarHeading: `Lecturers in ${found.navLabel}`,
        jumpPlaceholder: 'Jump to lecturer',
        groupSingular: 'lecturer',
        groupPlural: 'lecturers',
        totalCount: found.totalCount,
        coveredCount: found.coveredCount,
        legendSubjects: found.legendSubjects,
        groups: found.groups,
      } : null;
    }

    const found = hydratedParts.find(p => p.id === activePart) || hydratedParts[0];
    return found ? {
      mode: 'systems',
      eyebrow: found.eyebrow || found.shortTitle,
      navLabel: found.navLabel || found.shortTitle,
      title: found.displayTitle || found.title,
      sidebarHeading: `Blocks in ${found.eyebrow || found.navLabel}`,
      jumpPlaceholder: 'Jump to block',
      groupSingular: 'block',
      groupPlural: 'blocks',
      totalCount: found.totalCount,
      coveredCount: found.coveredCount,
      legendSubjects: found.legendSubjects,
      groups: found.blocks,
    } : null;
  }, [viewMode, hydratedParts, hydratedSubjects, activePart, activeSubject]);

  // Filtered groups for rendering (global across all tabs when searching; scoped to active tab otherwise)
  const {
    visibleGroups,
    visibleLecturesCount,
    globalLegendSubjects,
    matchingCoveredCount,
  } = useMemo(() => {
    if (!activeCollection) {
      return { visibleGroups: [], visibleLecturesCount: 0, globalLegendSubjects: [], matchingCoveredCount: 0 };
    }

    const passesFlags = (item) => {
      if (withNotesOnly && !item.hasNotes) return false;
      if (onlyBookmarked && !bookmarkedIds.has(item.topic.id)) return false;
      return true;
    };

    if (!isGlobalSearch) {
      let count = 0;
      let covered = 0;
      const groups = activeCollection.groups.map(group => {
        const filteredItems = group.items.filter(passesFlags);
        count += filteredItems.length;
        filteredItems.forEach(item => { if (item.hasNotes) covered += 1; });
        return { ...group, groupContext: null, visibleItems: filteredItems };
      }).filter(group => group.visibleItems.length > 0);

      return {
        visibleGroups: groups,
        visibleLecturesCount: count,
        globalLegendSubjects: activeCollection.legendSubjects,
        matchingCoveredCount: covered,
      };
    }

    let count = 0;
    let covered = 0;
    const presentSubjects = new Map();
    const groups = [];

    if (viewMode === 'systems') {
      hydratedParts.forEach(part => {
        const partMatches = fuzzyMatch(part.navLabel || '', queryTrimmed) || fuzzyMatch(part.title || '', queryTrimmed);
        part.blocks.forEach(block => {
          const blockMatches = partMatches || fuzzyMatch(block.title, queryTrimmed);
          const filteredItems = block.items.filter(item => {
            if (!passesFlags(item)) return false;
            return (
              blockMatches ||
              fuzzyMatch(item.topic.title, queryTrimmed) ||
              fuzzyMatch(item.instructor, queryTrimmed) ||
              fuzzyMatch(item.subjectDisplay, queryTrimmed)
            );
          });
          if (filteredItems.length > 0) {
            count += filteredItems.length;
            filteredItems.forEach(item => {
              if (item.hasNotes) covered += 1;
              if (!presentSubjects.has(item.subjectKey)) {
                presentSubjects.set(item.subjectKey, { key: item.subjectKey, display: item.subjectDisplay });
              }
            });
            groups.push({ ...block, groupContext: part.eyebrow || part.shortTitle, visibleItems: filteredItems });
          }
        });
      });
    } else {
      hydratedSubjects.forEach(subj => {
        const subjMatches = fuzzyMatch(subj.subject, queryTrimmed) || fuzzyMatch(subj.navLabel, queryTrimmed);
        subj.groups.forEach(group => {
          const filteredItems = group.items.filter(item => {
            if (!passesFlags(item)) return false;
            return (
              subjMatches ||
              fuzzyMatch(item.topic.title, queryTrimmed) ||
              fuzzyMatch(item.instructor, queryTrimmed) ||
              fuzzyMatch(item.subjectDisplay, queryTrimmed)
            );
          });
          if (filteredItems.length > 0) {
            count += filteredItems.length;
            filteredItems.forEach(item => {
              if (item.hasNotes) covered += 1;
              if (!presentSubjects.has(item.subjectKey)) {
                presentSubjects.set(item.subjectKey, { key: item.subjectKey, display: item.subjectDisplay });
              }
            });
            groups.push({ ...group, groupContext: subj.navLabel, visibleItems: filteredItems });
          }
        });
      });
    }

    const subjectOrder = ['ap', 'cp', 'haem', 'micro', 'pharm'];
    const legend = subjectOrder.filter(k => presentSubjects.has(k)).map(k => presentSubjects.get(k));

    return {
      visibleGroups: groups,
      visibleLecturesCount: count,
      globalLegendSubjects: legend,
      matchingCoveredCount: covered,
    };
  }, [activeCollection, hydratedParts, hydratedSubjects, viewMode, isGlobalSearch, queryTrimmed, withNotesOnly, onlyBookmarked, bookmarkedIds]);

  const handleSelectPart = useCallback((partId) => {
    jumpLockRef.current = null;
    setSearchTerm("");
    setDebouncedSearch("");
    setActivePart(partId);
    if (window.scrollY > 16) window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectSubject = useCallback((subjName) => {
    jumpLockRef.current = null;
    setSearchTerm("");
    setDebouncedSearch("");
    setActiveSubject(subjName);
    if (window.scrollY > 16) window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSetViewMode = useCallback((next) => {
    if (next === viewMode) return;
    jumpLockRef.current = null;
    setViewMode(next);
    safeSetStorage(VIEW_MODE_STORAGE_KEY, next);
    if (window.scrollY > 16) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [viewMode]);

  const handleJumpToAnchor = useCallback((anchorId) => {
    if (!anchorId) return;
    setActiveAnchorId(anchorId);
    jumpLockRef.current = prefersReducedMotion()
      ? null
      : { id: anchorId, until: Date.now() + 800 };
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const handleClearSearch = useCallback(() => {
    hasInteractedFilterRef.current = true;
    setSearchTerm("");
    setDebouncedSearch("");
    searchRef.current?.focus();
  }, []);

  const handleResetFilters = useCallback(() => {
    hasInteractedFilterRef.current = true;
    setSearchTerm("");
    setDebouncedSearch("");
    setWithNotesOnly(false);
    setOnlyBookmarked(false);
  }, []);

  // Scrollspy with live geometry + programmatic jump lock & back-to-top detection
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.block-section[id]'));
    if (sections.length === 0) {
      setActiveAnchorId('');
      return;
    }

    let rafId = null;

    const updateScrollSpy = () => {
      rafId = null;
      const y = window.scrollY || window.pageYOffset || 0;
      setShowBackToTop(y > 420);
      const topOffset = window.innerWidth >= 1024 ? 92 : (window.innerWidth >= 640 ? 124 : 120);

      const lock = jumpLockRef.current;
      if (lock && Date.now() < lock.until) {
        const target = document.getElementById(lock.id);
        const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 4;
        if (target && Math.abs(target.getBoundingClientRect().top - topOffset) > 32 && !atBottom) {
          setActiveAnchorId(prev => (prev === lock.id ? prev : lock.id));
          return;
        }
        jumpLockRef.current = null;
      }

      let nextId = sections[0].id;
      if (y >= 40) {
        for (let i = 0; i < sections.length; i++) {
          if (sections[i].getBoundingClientRect().top <= topOffset + 48) {
            nextId = sections[i].id;
          } else {
            break;
          }
        }
        const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 8;
        if (atBottom) {
          const lastSec = sections[sections.length - 1];
          if (lastSec.getBoundingClientRect().top < window.innerHeight * 0.5) {
            nextId = lastSec.id;
          }
        }
      }

      setActiveAnchorId(prev => (prev === nextId ? prev : nextId));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateScrollSpy);
    };

    const cancelJumpLock = () => {
      jumpLockRef.current = null;
    };

    updateScrollSpy();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', cancelJumpLock, { passive: true });
    window.addEventListener('touchstart', cancelJumpLock, { passive: true });
    window.addEventListener('mousedown', cancelJumpLock, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', cancelJumpLock);
      window.removeEventListener('touchstart', cancelJumpLock);
      window.removeEventListener('mousedown', cancelJumpLock);
    };
  }, [viewMode, activePart, activeSubject, visibleGroups.length]);

  // Keep active sidebar link inside sticky sidebar scroll area (desktop)
  useEffect(() => {
    const list = sidebarListRef.current;
    if (!list || !activeAnchorId || window.innerWidth < 1024) return;
    const activeLink = list.querySelector('.sidebar-link.active');
    if (!activeLink) return;
    const listRect = list.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const linkTop = linkRect.top - listRect.top + list.scrollTop;
    const linkBottom = linkTop + activeLink.offsetHeight;
    const viewTop = list.scrollTop;
    const viewBottom = viewTop + list.clientHeight;
    if (linkTop < viewTop + 12) {
      list.scrollTop = Math.max(0, linkTop - 16);
    } else if (linkBottom > viewBottom - 12) {
      list.scrollTop = linkBottom - list.clientHeight + 16;
    }
  }, [activeAnchorId]);

  // Keep active Part/Subject tab scrolled into view on narrow horizontal navs
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || isGlobalSearch) return;
    const activeTab = nav.querySelector('.nav-tab.active');
    if (!activeTab) return;
    const targetLeft = activeTab.offsetLeft - (nav.clientWidth - activeTab.offsetWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [viewMode, activePart, activeSubject, isGlobalSearch]);

  const hasActiveFilter = Boolean(isGlobalSearch || withNotesOnly || onlyBookmarked);
  const liveAnnouncement = hasInteractedFilterRef.current
    ? `${visibleLecturesCount} ${visibleLecturesCount === 1 ? 'lecture' : 'lectures'} shown`
    : '';

  if (!activeCollection) return null;

  const covCovered = isGlobalSearch ? matchingCoveredCount : activeCollection.coveredCount;
  const covTotal = isGlobalSearch ? visibleLecturesCount : activeCollection.totalCount;
  const pct = covTotal > 0 ? Math.round((covCovered / covTotal) * 100) : 0;
  const sidebarGroups = hasActiveFilter ? visibleGroups : activeCollection.groups;
  const sidebarHeading = isGlobalSearch
    ? (viewMode === 'systems' ? 'Matching blocks' : 'Matching lecturers')
    : activeCollection.sidebarHeading;
  const activeLegendSubjects = isGlobalSearch ? globalLegendSubjects : activeCollection.legendSubjects;
  const showLegendSlot = viewMode === 'systems' || isGlobalSearch;
  const showLegend = showLegendSlot && activeLegendSubjects.length > 0;

  return (
    <div className="app-shell">
      <a href="#lectures-main" className="skip-link">Skip to lectures</a>

      {/* ─── HEADER ─── */}
      <header className="site-header">
        <div className="header-inner">
          <a
            href="./"
            className="wordmark"
            onClick={(e) => {
              e.preventDefault();
              handleLogoClick();
              handleResetFilters();
              scrollToTop();
            }}
          >
            MedVault
          </a>

          <div className="mode-switch" role="group" aria-label="Browse mode">
            <button
              type="button"
              className={`mode-btn ${viewMode === 'systems' ? 'active' : ''}`}
              data-label="Systems"
              aria-pressed={viewMode === 'systems'}
              onClick={() => handleSetViewMode('systems')}
            >
              Systems
            </button>
            <button
              type="button"
              className={`mode-btn ${viewMode === 'subjects' ? 'active' : ''}`}
              data-label="Subjects"
              aria-pressed={viewMode === 'subjects'}
              onClick={() => handleSetViewMode('subjects')}
            >
              Subjects
            </button>
          </div>

          <nav ref={navRef} className="primary-nav" aria-label={viewMode === 'systems' ? 'Parts' : 'Subjects'}>
            {viewMode === 'systems' ? (
              hydratedParts.map(part => {
                const isActive = !isGlobalSearch && part.id === activePart;
                const label = part.navLabel || part.shortTitle;
                return (
                  <button
                    key={part.id}
                    type="button"
                    className={`nav-tab ${isActive ? 'active' : ''}`}
                    data-label={label}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectPart(part.id)}
                  >
                    {label}
                  </button>
                );
              })
            ) : (
              hydratedSubjects.map(subj => {
                const isActive = !isGlobalSearch && subj.subject === activeSubject;
                return (
                  <button
                    key={subj.subject}
                    type="button"
                    className={`nav-tab ${isActive ? 'active' : ''}`}
                    data-label={subj.navLabel}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectSubject(subj.subject)}
                  >
                    {subj.navLabel}
                  </button>
                );
              })
            )}
          </nav>

          <button
            type="button"
            className="mobile-search-toggle"
            aria-label={mobileSearchOpen ? 'Hide search' : 'Search lectures'}
            aria-expanded={mobileSearchOpen}
            onClick={() => {
              setMobileSearchOpen(prev => {
                const next = !prev;
                if (next) requestAnimationFrame(() => searchRef.current?.focus());
                return next;
              });
            }}
          >
            {mobileSearchOpen ? <IconX size={18} /> : <IconSearch size={18} />}
          </button>

          <label className={`search-box ${mobileSearchOpen || searchTerm ? 'mobile-open' : ''}`}>
            <IconSearch size={16} className="search-icon" />
            <span className="sr-only">Search lectures</span>
            <input
              id="search-input"
              ref={searchRef}
              type="search"
              className="search-input"
              placeholder="Search all lectures or lecturers"
              value={searchTerm}
              onChange={e => {
                hasInteractedFilterRef.current = true;
                setSearchTerm(e.target.value);
              }}
              autoComplete="off"
            />
            {searchTerm && (
              <button
                type="button"
                className="search-clear"
                onClick={handleClearSearch}
                aria-label="Clear search"
              >
                <IconX size={14} />
              </button>
            )}
          </label>
        </div>
      </header>

      {/* ─── TWO-COLUMN BODY ─── */}
      <div className="body-layout">
        <aside
          ref={sidebarRef}
          className="sidebar"
          aria-label={viewMode === 'systems' ? 'Blocks' : 'Lecturers'}
        >
          <div className="sidebar-heading">{sidebarHeading}</div>

          {/* Mobile (< 640px) block/lecturer <select> jump */}
          <div className="mobile-jump-wrap">
            <label htmlFor="mobile-jump-select" className="sr-only">{activeCollection.jumpPlaceholder}</label>
            <select
              id="mobile-jump-select"
              className="jump-select"
              value=""
              onChange={e => handleJumpToAnchor(e.target.value)}
            >
              <option value="" disabled>{activeCollection.jumpPlaceholder}</option>
              {sidebarGroups.map(group => (
                <option key={group.id} value={group.id}>
                  {group.groupContext ? `${group.groupContext} · ` : (viewMode === 'systems' && group.number != null ? `${String(group.number).padStart(2, '0')} · ` : '')}
                  {group.shortTitle} ({isGlobalSearch ? group.visibleItems.length : `${group.coveredCount}/${group.totalCount}`})
                </option>
              ))}
            </select>
          </div>

          {/* Tablet horizontal scroller (640–1023px) & Desktop sticky list (>= 1024px) */}
          <ol ref={sidebarListRef} className="sidebar-list">
            {sidebarGroups.map(group => {
              const isActive = activeAnchorId === group.id;
              return (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className={`sidebar-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={e => {
                      e.preventDefault();
                      handleJumpToAnchor(group.id);
                    }}
                  >
                    <span className="sidebar-num">
                      {String(group.number ?? '').padStart(2, '0')}
                    </span>
                    <span className="sidebar-title">{group.shortTitle}</span>
                    <span className="sidebar-ratio">
                      {isGlobalSearch ? group.visibleItems.length : `${group.coveredCount}/${group.totalCount}`}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>

          <div className="sidebar-footer">
            <div className="coverage-box">
              <p className="coverage-text">
                <strong>{covCovered} of {covTotal}</strong> {isGlobalSearch ? 'matching lectures have notes' : 'lectures have notes'}
              </p>
              <div
                className="coverage-track"
                role="progressbar"
                aria-valuenow={covCovered}
                aria-valuemin={0}
                aria-valuemax={covTotal}
                aria-label="Notes coverage"
              >
                <div className="coverage-fill" style={{ width: `${pct}%` }}></div>
              </div>
              <p className="coverage-cta">
                Have notes for a missing lecture?{' '}
                <button type="button" className="inline-link" onClick={() => setIsRequestOpen(true)}>
                  Send them in.
                </button>
              </p>
            </div>

            {showLegend ? (
              <div className="sidebar-legend" aria-label="Subject color key">
                <div className="sidebar-heading">Subjects</div>
                <ul className="sidebar-legend-list">
                  {activeLegendSubjects.map(subj => (
                    <li key={subj.key} className="sidebar-legend-item">
                      <span className={`legend-swatch ${subj.key}`} aria-hidden="true"></span>
                      <span>{subj.display}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : showLegendSlot ? (
              <div className="sidebar-legend sidebar-legend-empty" aria-hidden="true"></div>
            ) : null}
          </div>
        </aside>

        <main id="lectures-main" className="index-col">
          <div className="sr-only" role="status" aria-live="polite">{liveAnnouncement}</div>

          <div className="eyebrow-row">
            <span className="part-eyebrow">{isGlobalSearch ? 'Search results' : activeCollection.eyebrow}</span>
            <div className="utility-links">
              <button type="button" className="util-link" onClick={() => setIsChangelogOpen(true)}>
                Changelog
              </button>
              <button
                type="button"
                className="util-link"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? 'Dark mode' : 'Light mode'}
              </button>
              <button
                type="button"
                className="util-link"
                onClick={handleSwitchToClassic}
              >
                Classic view
              </button>
            </div>
          </div>

          <h1 className="part-title">
            {isGlobalSearch ? `Results for “${queryTrimmed}”` : activeCollection.title}
          </h1>
          {(() => {
            const leadText = isGlobalSearch ? (
              <p className="part-lead">
                {visibleLecturesCount} {visibleLecturesCount === 1 ? 'lecture' : 'lectures'} across {visibleGroups.length}{' '}
                {visibleGroups.length === 1 ? activeCollection.groupSingular : activeCollection.groupPlural}
                {' · '}
                <button type="button" className="inline-link" onClick={handleClearSearch}>
                  Clear search
                </button>
              </p>
            ) : (
              <p className="part-lead">
                {activeCollection.totalCount} lectures · {activeCollection.groups.length}{' '}
                {activeCollection.groups.length === 1 ? activeCollection.groupSingular : activeCollection.groupPlural}
              </p>
            );
            const filterChecks = (
              <div className="filter-checks">
                {(bookmarkedIds.size > 0 || onlyBookmarked) && (
                  <label className="check-label">
                    <input
                      type="checkbox"
                      checked={onlyBookmarked}
                      onChange={e => {
                        hasInteractedFilterRef.current = true;
                        setOnlyBookmarked(e.target.checked);
                      }}
                    />
                    <span>Pinned ({bookmarkedIds.size})</span>
                  </label>
                )}

                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={withNotesOnly}
                    onChange={e => {
                      hasInteractedFilterRef.current = true;
                      setWithNotesOnly(e.target.checked);
                    }}
                  />
                  <span>With notes only</span>
                </label>
              </div>
            );

            return (
              <div className="subject-meta-bar">
                {leadText}
                {filterChecks}
              </div>
            );
          })()}

          <div className="index-results" key={isGlobalSearch ? `search-${viewMode}` : `${viewMode}-${viewMode === 'systems' ? activePart : activeSubject}`}>
          {visibleGroups.length === 0 ? (
            <div className="empty-state">
              {queryTrimmed ? (
                <>
                  <p>No lectures match “{queryTrimmed}” across the archive.</p>
                  <button type="button" className="inline-link" onClick={handleClearSearch}>
                    Clear search
                  </button>
                </>
              ) : onlyBookmarked && bookmarkedIds.size === 0 ? (
                <>
                  <p>No pinned lectures yet. Pin a lecture to keep it here for exam review.</p>
                  <button type="button" className="inline-link" onClick={handleResetFilters}>
                    Reset filters
                  </button>
                </>
              ) : (
                <>
                  <p>No lectures match the active filters in this section.</p>
                  <button type="button" className="inline-link" onClick={handleResetFilters}>
                    Reset filters
                  </button>
                </>
              )}
            </div>
          ) : (
            visibleGroups.map(group => {
              const headingId = `${group.id}-heading`;
              return (
                <section
                  key={group.id}
                  id={group.id}
                  aria-labelledby={headingId}
                  className="block-section"
                >
                  <div className="block-header">
                    <span className="block-num">{String(group.number ?? '').padStart(2, '0')}</span>
                    <h2 id={headingId} className="block-title">{group.title}</h2>
                    {group.groupContext && (
                      <span className="block-context">{group.groupContext}</span>
                    )}
                    <span className="block-count">{group.coveredCount} of {group.totalCount} with notes</span>
                  </div>

                  <ul className="lecture-list">
                    {group.visibleItems.map(item => {
                      const { topic, subjectKey, subjectDisplay, instructor, hasNotes } = item;
                      const hasG = isValidHttpUrl(topic.gdoc);
                      const hasN = isValidHttpUrl(topic.nlm);
                      const hasS = isValidHttpUrl(topic.slide);
                      const isPinned = bookmarkedIds.has(topic.id);
                      const showSubjectColors = viewMode === 'systems' || isGlobalSearch;

                      return (
                        <li
                          key={topic.id}
                          className={`lecture-row ${hasNotes ? '' : 'no-notes'}`}
                          data-row-subj={showSubjectColors ? subjectKey : undefined}
                        >
                          <div className="lecture-text">
                            <span className="lecture-title">
                              {highlightText(topic.title, debouncedSearch)}
                            </span>
                            {(viewMode === 'systems' || isGlobalSearch) && (
                              <span className="lecture-meta">
                                {highlightText(instructor, debouncedSearch)}
                                {isGlobalSearch && viewMode === 'subjects' ? (
                                  <> · {subjectDisplay}</>
                                ) : (
                                  viewMode === 'systems' && (
                                    <span className="sr-only"> — {subjectDisplay}</span>
                                  )
                                )}
                              </span>
                            )}
                          </div>

                          <div className="lecture-actions">
                            {hasG && (
                              <a
                                href={topic.gdoc}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="row-link row-link-notes"
                                aria-label={`Notes: ${topic.title}`}
                                onClick={() => handleResourceClick('gdoc', topic.title, topic.id)}
                              >
                                Notes
                              </a>
                            )}
                            {hasS && (
                              <a
                                href={topic.slide}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="row-link row-link-slides"
                                aria-label={`Open slides or PDF for ${topic.title} (new tab)`}
                                onClick={() => handleResourceClick('slide', topic.title, topic.id)}
                              >
                                Slides ↗
                              </a>
                            )}
                            {hasN && (
                              <a
                                href={topic.nlm}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="row-link row-link-nlm"
                                aria-label={`Open ${topic.title} in NotebookLM (new tab)`}
                                onClick={() => handleResourceClick('notebook_lm', topic.title, topic.id)}
                              >
                                NotebookLM ↗
                              </a>
                            )}
                            {(hasG || hasS) && !hasN && (
                              <span className="row-link-spacer" aria-hidden="true"></span>
                            )}
                            {!hasG && !hasN && !hasS && (
                              <span className="no-notes-label">No notes yet</span>
                            )}
                            <button
                              type="button"
                              className={`pin-toggle ${isPinned ? 'pinned' : ''}`}
                              onClick={() => toggleBookmark(topic.id)}
                              aria-label={isPinned ? `Unpin ${topic.title}` : `Pin ${topic.title} for review`}
                              aria-pressed={isPinned}
                              title={isPinned ? 'Pinned for review' : 'Pin for review'}
                            >
                              <IconBookmark size={14} filled={isPinned} />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })
          )}
          </div>

          <footer className="site-footer">
            <span>MedVault · Curated medical lecture index</span>
            <span>
              <a
                href="https://github.com/veeohdi/lectures"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                GitHub
              </a>
            </span>
          </footer>
        </main>
      </div>

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? '' : 'hidden'}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
        aria-hidden={!showBackToTop}
      >
        <IconArrowUp size={18} />
      </button>

      {/* ─── CHANGELOG MODAL ─── */}
      {isChangelogOpen && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setIsChangelogOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="changelog-modal-title" className="modal-panel wide">
            <div className="modal-header">
              <h2 id="changelog-modal-title" className="modal-title">Changelog</h2>
              <button type="button" className="modal-close" onClick={() => setIsChangelogOpen(false)} aria-label="Close"><IconX size={16} /></button>
            </div>
            <div className="modal-body">
              {isLoadingCommits && <p className="muted-text">Loading updates from GitHub…</p>}
              {commitError && <p className="form-error">{commitError}</p>}
              {!isLoadingCommits && !commitError && apiCommits.length === 0 && <p className="muted-text">No recent updates found.</p>}
              {!isLoadingCommits && !commitError && apiCommits.length > 0 && (
                <div className="timeline">
                  {apiCommits.map(log => (
                    <div key={log.sha} className="timeline-item">
                      <div className="timeline-meta">
                        <span className="timeline-date">{log.date}</span>
                        <a href={log.url} target="_blank" rel="noopener noreferrer" className="timeline-link">Commit</a>
                      </div>
                      <ul className="timeline-changes">
                        {log.changes.map((c, i) => <li key={i}>{c}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isRequestOpen && <RequestUpdateModal onClose={() => setIsRequestOpen(false)} showToast={showToast} />}
      {easterEggFound && <EasterEggModal onClose={() => setEasterEggFound(false)} />}

      <div className={`toast ${toast.visible ? '' : 'hidden'}`} role="status" aria-live="polite">
        {toast.message}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
