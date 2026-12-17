        const { useState, useMemo, useEffect, useRef, useCallback } = React;
        const MOTION_PROPS = new Set([
          'initial', 'animate', 'exit', 'whileInView', 'viewport',
          'transition', 'layout', 'layoutId', 'variants', 'whileHover', 'whileTap'
        ]);
        const motionFallback = new Proxy({}, {
          get: (_, tag) => React.forwardRef((props, ref) => {
            const cleanProps = { ref };
            for (const k in props) {
              if (!MOTION_PROPS.has(k)) cleanProps[k] = props[k];
            }
            return React.createElement(tag, cleanProps);
          })
        });
        const { motion, AnimatePresence } = window.Motion || {
          motion: motionFallback,
          AnimatePresence: ({ children }) => children
        };

        /* ─── HELPERS ─── */
        const CUSTOM_LINKS_STORAGE_KEY = 'medvault-custom-links';
        const BOOKMARKS_STORAGE_KEY = 'medvault-bookmarks';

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
                if (!customG && !customN) return { ...topic };
                return {
                  ...topic,
                  ...(isValidHttpUrl(customG) ? { gdoc: customG } : {}),
                  ...(isValidHttpUrl(customN) ? { nlm: customN } : {}),
                };
              })
            }))
          }));
        }

        /* ─── SVG ICONS ─── */
        const Icon = ({ children, size = 24, className = "", style, fill = "none" }) => (
          <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>{children}</svg>
        );

        const IconSearch = (p) => <Icon {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></Icon>;
        const IconFileText = (p) => <Icon {...p}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></Icon>;
        const IconBookOpen = (p) => <Icon {...p}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></Icon>;
        const IconPlus = (p) => <Icon {...p}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></Icon>;
        const IconExternalLink = (p) => <Icon {...p}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></Icon>;
        const IconX = (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Icon>;
        const IconCopy = (p) => <Icon {...p}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></Icon>;
        const IconCheck = (p) => <Icon {...p}><polyline points="20 6 9 17 4 12"/></Icon>;
        const IconSun = (p) => <Icon {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></Icon>;
        const IconMoon = (p) => <Icon {...p}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></Icon>;
        const IconLayers = (p) => <Icon {...p}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></Icon>;
        const IconBookmark = ({ filled, ...p }) => <Icon {...p} fill={filled ? "currentColor" : "none"}><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></Icon>;
        const IconChevronDown = (p) => <Icon {...p}><polyline points="6 9 12 15 18 9"/></Icon>;
        const IconArrowUp = (p) => <Icon {...p}><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></Icon>;

        /* ─── SUBJECT METADATA ─── */
        const SUBJECT_META = {
          "Anatomical Pathology": { key: "pathology", short: "AP" },
          "Chemical Pathology":   { key: "chemistry", short: "CP" },
          "Haematology":          { key: "haematology", short: "Haem" },
          "Medical Microbiology": { key: "microbiology", short: "Micro" },
          "Pharmacology":         { key: "pharmacology", short: "Pharm" },
        };

        const getSubjectMeta = (name) =>
          SUBJECT_META[name] || { key: "pathology", short: name };

        const makeSectionAnchor = (subject, instructor) =>
          'sec-' + (subject + '-' + instructor).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

        /* ─── THEME HOOK ─── */
        function useTheme() {
          const [theme, setTheme] = useState(() => {
            return document.documentElement.getAttribute('data-theme') || 'dark';
          });

          const toggle = useCallback(() => {
            const next = theme === 'light' ? 'dark' : 'light';
            setTheme(next);
            document.documentElement.setAttribute('data-theme', next);
            safeSetStorage('medvault-theme', next);
            document.querySelector('meta[name="theme-color"]')
              ?.setAttribute('content', next === 'dark' ? '#101113' : '#f7f6f2');
          }, [theme]);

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

          useEffect(() => {
            return () => clearTimeout(clickTimeout.current);
          }, []);

          useEffect(() => {
            if (easterEggFound) {
              document.body.classList.add('easter-egg');
              if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
            }
          }, [easterEggFound]);

          return { easterEggFound, setEasterEggFound, handleLogoClick };
        }

        /* ─── EASTER EGG MODAL ─── */
        function EasterEggModal({ onClose }) {
          const [name, setName] = useState('');
          const [isSubmitting, setIsSubmitting] = useState(false);
          const [isSent, setIsSent] = useState(false);
          const [errorMsg, setErrorMsg] = useState('');
          const closeTimer = useRef(null);

          useEffect(() => {
            return () => clearTimeout(closeTimer.current);
          }, []);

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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="easter-egg-title"
                initial={{ scale: 0.97, y: 8 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.97, y: 8 }}
                transition={{ duration: 0.16 }}
                className="modal-panel"
              >
                <div className="modal-header">
                  <h2 id="easter-egg-title" className="modal-title">Secret unlocked</h2>
                  <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><IconX size={15} /></button>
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
                      <button type="button" className="btn btn-ghost" onClick={onClose} disabled={isSubmitting}>Close</button>
                      <button type="submit" className="btn btn-primary" disabled={isSubmitting || isSent}>
                        {isSent ? 'Sent' : isSubmitting ? 'Sending…' : 'Send note'}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          );
        }

        /* ─── REQUEST UPDATE MODAL ─── */
        function RequestUpdateModal({ onClose, showToast }) {
          const [name, setName] = useState('');
          const [reqType, setReqType] = useState('new_topic');
          const [message, setMessage] = useState('');
          const [isSubmitting, setIsSubmitting] = useState(false);
          const [isSent, setIsSent] = useState(false);
          const [errorMsg, setErrorMsg] = useState('');
          const closeTimer = useRef(null);

          useEffect(() => {
            return () => clearTimeout(closeTimer.current);
          }, []);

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
                setErrorMsg('Error — please try again.');
              }
            } catch {
              setErrorMsg('Error — please try again.');
            } finally {
              setIsSubmitting(false);
            }
          };

          return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="request-modal-title"
                initial={{ scale: 0.97, y: 8 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.97, y: 8 }}
                transition={{ duration: 0.16 }}
                className="modal-panel wide"
              >
                <div className="modal-header">
                  <h2 id="request-modal-title" className="modal-title">Request an Update</h2>
                  <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><IconX size={15} /></button>
                </div>
                <div className="modal-body">
                  {isSent ? (
                    <div className="request-success">
                      <div className="request-success-mark"><IconCheck size={20} /></div>
                      <h3 className="request-success-title">Request received</h3>
                      <p className="request-success-text">Thank you — we will review it and update the archive.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="request-form">
                      <p className="modal-desc">Missing a lecture, slide link, or NotebookLM summary? Let us know below.</p>

                      <div className="request-field">
                        <label className="request-label" htmlFor="req-name">Your name <span className="request-optional">(optional)</span></label>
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

                      <div className="request-field">
                        <label className="request-label">Category</label>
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

                      <div className="request-field">
                        <label className="request-label" htmlFor="req-message">Details</label>
                        <textarea
                          id="req-message"
                          className="request-textarea"
                          placeholder={reqType === 'new_topic' ? 'e.g. "Antifungal drugs" under Pharmacology, Prof. Adu'
                            : reqType === 'update_existing' ? 'e.g. Haematology lecture on Anaemias needs the Google Docs link'
                            : reqType === 'report_issue' ? 'Describe the issue you encountered…'
                            : 'Tell us more…'}
                          value={message}
                          onChange={e => { setMessage(e.target.value); if (errorMsg) setErrorMsg(''); }}
                          disabled={isSubmitting}
                          rows={3}
                        />
                      </div>

                      {errorMsg && <p className="form-error" role="alert">{errorMsg}</p>}

                      <div className="modal-actions">
                        <button type="button" className="btn btn-ghost" onClick={onClose} disabled={isSubmitting}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={isSubmitting || !message.trim()}>
                          {isSubmitting ? 'Sending…' : 'Submit Request'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        }

        /* ============================================
           MAIN APP
           ============================================ */
        function App() {
          const [data, setData] = useState(loadInitialLectureData);
          const [viewMode, setViewMode] = useState(() => {
            try {
              const param = new URLSearchParams(window.location.search).get('view');
              if (param === 'systems' || param === 'subjects') return param;
            } catch {
              // Ignore URLSearchParams errors
            }
            const saved = safeGetStorage('medvault-view-mode');
            return saved === 'systems' ? 'systems' : 'subjects';
          });
          const [searchTerm, setSearchTerm] = useState("");
          const [debouncedSearch, setDebouncedSearch] = useState("");
          const [activeSubject, setActiveSubject] = useState("All");
          const [activePart, setActivePart] = useState("All");
          const [bookmarkedIds, setBookmarkedIds] = useState(loadInitialBookmarks);
          const [onlyBookmarked, setOnlyBookmarked] = useState(false);
          const [statusFilter, setStatusFilter] = useState('all');
          const [collapsedGroups, setCollapsedGroups] = useState(() => new Set());
          const [activeAnchorId, setActiveAnchorId] = useState('');
          const [showBackToTop, setShowBackToTop] = useState(false);
          const [copiedId, setCopiedId] = useState(null);
          const [toast, setToast] = useState({ visible: false, message: '' });
          const [linkModal, setLinkModal] = useState({ isOpen: false });
          const [newUrlInput, setNewUrlInput] = useState("");
          const [linkError, setLinkError] = useState("");
          const [isChangelogOpen, setIsChangelogOpen] = useState(false);
          const [isRequestOpen, setIsRequestOpen] = useState(false);
          const [apiCommits, setApiCommits] = useState([]);
          const [isLoadingCommits, setIsLoadingCommits] = useState(false);
          const [commitError, setCommitError] = useState(null);

          const searchRef = useRef(null);
          const sidebarRef = useRef(null);
          const commitsLoadedRef = useRef(false);
          const { theme, toggle: toggleTheme } = useTheme();
          const { easterEggFound, setEasterEggFound, handleLogoClick } = useEasterEggs();

          // Debounce search
          useEffect(() => {
            const timer = setTimeout(() => {
              if (searchTerm.trim().toLowerCase() === 'liquidglass') {
                setEasterEggFound(true);
                setSearchTerm("");
                setDebouncedSearch("");
                return;
              }
              setDebouncedSearch(searchTerm);
            }, 220);
            return () => clearTimeout(timer);
          }, [searchTerm, setEasterEggFound]);

          const closeLinkModal = useCallback(() => {
            setLinkModal({ isOpen: false });
            setNewUrlInput("");
            setLinkError("");
          }, []);

          // Cmd/Ctrl+K and Escape
          useEffect(() => {
            const handler = (e) => {
              if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                searchRef.current?.focus();
              }
              if (e.key === 'Escape') {
                if (linkModal.isOpen) {
                  closeLinkModal();
                } else if (isChangelogOpen) {
                  setIsChangelogOpen(false);
                } else if (isRequestOpen) {
                  setIsRequestOpen(false);
                } else if (easterEggFound) {
                  setEasterEggFound(false);
                } else if (document.activeElement === searchRef.current) {
                  setSearchTerm("");
                  searchRef.current?.blur();
                }
              }
            };
            window.addEventListener('keydown', handler);
            return () => window.removeEventListener('keydown', handler);
          }, [linkModal.isOpen, isChangelogOpen, isRequestOpen, easterEggFound, closeLinkModal, setEasterEggFound]);

          // GitHub commits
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
                  .slice(0, 5)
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
            if (window.scrollY > 24) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }, []);

          const handleViewModeChange = useCallback((next) => {
            setViewMode(next);
            safeSetStorage('medvault-view-mode', next);
            scrollToTop();
          }, [scrollToTop]);

          const handleSelectSubject = useCallback((subj) => {
            setActiveSubject(subj);
            scrollToTop();
          }, [scrollToTop]);

          const handleSelectPart = useCallback((partId) => {
            setActivePart(partId);
            scrollToTop();
          }, [scrollToTop]);

          const hydratedParts = useMemo(() => {
            const topicMap = new Map();
            data.forEach((subj, subjectIdx) => {
              const meta = getSubjectMeta(subj.subject);
              subj.sections.forEach((sec, sectionIdx) => {
                sec.topics.forEach(topic => {
                  topicMap.set(topic.id, {
                    topic,
                    subject: subj.subject,
                    subjectKey: meta.key,
                    subjectShort: meta.short,
                    instructor: sec.instructor,
                    subjectIdx,
                    sectionIdx,
                  });
                });
              });
            });

            const assignedIds = new Set();
            const curriculum = typeof studyCurriculum !== 'undefined' ? studyCurriculum : [];
            const parts = curriculum.map(part => {
              let partCount = 0;
              const blocks = part.blocks.map(block => {
                const items = [];
                block.topicIds.forEach(id => {
                  const found = topicMap.get(id);
                  if (found) {
                    assignedIds.add(id);
                    items.push(found);
                  }
                });
                partCount += items.length;
                return { ...block, items };
              }).filter(block => block.items.length > 0);
              return { ...part, totalCount: partCount, blocks };
            }).filter(part => part.blocks.length > 0);

            const unassignedItems = [];
            topicMap.forEach((entry, id) => {
              if (!assignedIds.has(id)) unassignedItems.push(entry);
            });
            if (unassignedItems.length > 0) {
              parts.push({
                id: 'part-unassigned',
                title: 'Unassigned Topics',
                shortTitle: 'Unassigned',
                accentKey: 'chemistry',
                totalCount: unassignedItems.length,
                blocks: [{
                  id: 'block-unassigned',
                  number: null,
                  title: 'Unassigned Topics',
                  items: unassignedItems,
                }],
              });
            }

            return parts;
          }, [data]);

          const subjectTotals = useMemo(() => {
            let all = 0;
            const bySubject = {};
            data.forEach(subj => {
              let count = 0;
              subj.sections.forEach(sec => { count += sec.topics.length; });
              bySubject[subj.subject] = count;
              all += count;
            });
            return { all, bySubject };
          }, [data]);

          const totalPartsTopics = useMemo(
            () => hydratedParts.reduce((acc, p) => acc + p.totalCount, 0),
            [hydratedParts]
          );

          // Subtle active accent attribute on documentElement
          useEffect(() => {
            const root = document.documentElement;
            if (viewMode === 'systems') {
              if (activePart === "All") {
                delete root.dataset.subject;
              } else {
                const part = hydratedParts.find(p => p.id === activePart);
                if (part) root.dataset.subject = part.accentKey;
                else delete root.dataset.subject;
              }
            } else if (activeSubject === "All") {
              delete root.dataset.subject;
            } else {
              const meta = getSubjectMeta(activeSubject);
              root.dataset.subject = meta.key;
            }
            return () => { delete document.documentElement.dataset.subject; };
          }, [viewMode, activeSubject, activePart, hydratedParts]);

          const toastTimeout = useRef(null);
          const copiedTimeout = useRef(null);
          useEffect(() => {
            return () => {
              clearTimeout(toastTimeout.current);
              clearTimeout(copiedTimeout.current);
            };
          }, []);

          const showToast = useCallback((msg) => {
            setToast({ visible: true, message: msg });
            clearTimeout(toastTimeout.current);
            toastTimeout.current = setTimeout(() => setToast({ visible: false, message: '' }), 2800);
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

          const handleToggleOnlyBookmarked = useCallback(() => {
            setOnlyBookmarked(prev => {
              const next = !prev;
              if (next && bookmarkedIds.size > 0) {
                if (viewMode === 'subjects' && activeSubject !== 'All') {
                  const activeSubjObj = data.find(s => s.subject === activeSubject);
                  const hasAnyInSubject = activeSubjObj?.sections.some(sec =>
                    sec.topics.some(t => bookmarkedIds.has(t.id))
                  );
                  if (!hasAnyInSubject) setActiveSubject('All');
                } else if (viewMode === 'systems' && activePart !== 'All') {
                  const activePartObj = hydratedParts.find(p => p.id === activePart);
                  const hasAnyInPart = activePartObj?.blocks.some(b =>
                    b.items.some(item => bookmarkedIds.has(item.topic.id))
                  );
                  if (!hasAnyInPart) setActivePart('All');
                }
              }
              return next;
            });
          }, [bookmarkedIds, viewMode, activeSubject, activePart, data, hydratedParts]);

          const handleToggleStatusFilter = useCallback((target) => {
            setStatusFilter(prev => prev === target ? 'all' : target);
          }, []);

          const handleResetFilters = useCallback(() => {
            setSearchTerm("");
            setDebouncedSearch("");
            setOnlyBookmarked(false);
            setStatusFilter('all');
          }, []);

          const matchesTopicFilters = useCallback((topic) => {
            if (onlyBookmarked && !bookmarkedIds.has(topic.id)) return false;
            if (statusFilter === 'partial') {
              const hasG = isValidHttpUrl(topic.gdoc);
              const hasN = isValidHttpUrl(topic.nlm);
              return (hasG || hasN) && !(hasG && hasN);
            }
            if (statusFilter === 'none') {
              return !isValidHttpUrl(topic.gdoc) && !isValidHttpUrl(topic.nlm);
            }
            return true;
          }, [onlyBookmarked, bookmarkedIds, statusFilter]);

          const handleSaveLink = useCallback(() => {
            const trimmed = newUrlInput.trim();
            if (!isValidHttpUrl(trimmed)) {
              setLinkError('Please enter a valid http:// or https:// URL.');
              return;
            }
            const { subjectIdx, sectionIdx, topicId, type } = linkModal;
            setData(prev => prev.map((subj, sIdx) => {
              if (sIdx !== subjectIdx) return subj;
              return {
                ...subj,
                sections: subj.sections.map((sec, secI) => {
                  if (secI !== sectionIdx) return sec;
                  return {
                    ...sec,
                    topics: sec.topics.map(t => t.id === topicId ? { ...t, [type]: trimmed } : t)
                  };
                })
              };
            }));
            try {
              const existing = JSON.parse(safeGetStorage(CUSTOM_LINKS_STORAGE_KEY) || '{}');
              const nextSaved = existing && typeof existing === 'object' ? { ...existing } : {};
              nextSaved[`${topicId}:${type}`] = trimmed;
              safeSetStorage(CUSTOM_LINKS_STORAGE_KEY, JSON.stringify(nextSaved));
            } catch {
              // Ignore storage parse/write errors
            }
            showToast(`Linked to ${type === 'gdoc' ? 'Google Docs' : 'NotebookLM'}`);
            closeLinkModal();
          }, [linkModal, newUrlInput, showToast, closeLinkModal]);

          const handleCopy = useCallback(async (url, id) => {
            let copied = false;
            try {
              if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(url);
                copied = true;
              }
            } catch {
              copied = false;
            }
            if (!copied) {
              try {
                const ta = document.createElement('textarea');
                ta.value = url;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                copied = document.execCommand('copy');
                document.body.removeChild(ta);
              } catch {
                copied = false;
              }
            }
            if (copied) {
              setCopiedId(id);
              showToast("Link copied");
              clearTimeout(copiedTimeout.current);
              copiedTimeout.current = setTimeout(() => setCopiedId(null), 2000);
            } else {
              showToast("Could not copy link");
            }
          }, [showToast]);

          const handleResourceClick = useCallback((type, title, id) => {
            if (typeof window !== 'undefined' && window.gtag) {
              window.gtag('event', 'open_resource', {
                resource_type: type,
                topic_title: title,
                topic_id: id
              });
            }
          }, []);

          const isSearching = debouncedSearch.trim().length > 0;

          const { filteredData, totalTopics, subjectStatusCounts } = useMemo(() => {
            const query = (debouncedSearch || '').trim();
            let total = 0;
            let partialCount = 0;
            let noneCount = 0;

            const filtered = data
              .filter(s => activeSubject === "All" || s.subject === activeSubject)
              .map(s => {
                let subjTotal = 0;
                const subjectMatches = query ? fuzzyMatch(s.subject, query) : false;
                const mappedSections = s.sections
                  .map(sec => {
                    const instructorMatches = query ? fuzzyMatch(sec.instructor, query) : false;
                    const searchMatchedTopics = sec.topics.filter(t => {
                      if (onlyBookmarked && !bookmarkedIds.has(t.id)) return false;
                      return !query || subjectMatches || instructorMatches || fuzzyMatch(t.title, query);
                    });

                    searchMatchedTopics.forEach(t => {
                      const hasG = isValidHttpUrl(t.gdoc);
                      const hasN = isValidHttpUrl(t.nlm);
                      if ((hasG || hasN) && !(hasG && hasN)) partialCount += 1;
                      else if (!hasG && !hasN) noneCount += 1;
                    });

                    const filteredTopics = searchMatchedTopics.filter(t => matchesTopicFilters(t));
                    subjTotal += filteredTopics.length;
                    return { ...sec, topics: filteredTopics };
                  })
                  .filter(sec => sec.topics.length > 0);
                total += subjTotal;
                return { ...s, totalCount: subjTotal, sections: mappedSections };
              })
              .filter(s => s.sections.length > 0);

            return { filteredData: filtered, totalTopics: total, subjectStatusCounts: { partialCount, noneCount } };
          }, [data, debouncedSearch, activeSubject, onlyBookmarked, bookmarkedIds, matchesTopicFilters]);

          const { filteredParts, totalSystemTopics, totalSystemBlocks, systemStatusCounts } = useMemo(() => {
            const query = (debouncedSearch || '').trim();
            let topicTotal = 0;
            let blockTotal = 0;
            let partialCount = 0;
            let noneCount = 0;

            const parts = hydratedParts
              .filter(part => activePart === "All" || part.id === activePart)
              .map(part => {
                let partCount = 0;
                const filteredBlocks = part.blocks
                  .map(block => {
                    const blockLabel = block.number != null ? `Block ${block.number} ${block.title}` : block.title;
                    const blockMatches = query ? fuzzyMatch(blockLabel, query) : false;
                    const searchMatchedItems = block.items.filter(item => {
                      if (onlyBookmarked && !bookmarkedIds.has(item.topic.id)) return false;
                      if (!query || blockMatches) return true;
                      return (
                        fuzzyMatch(item.topic.title, query) ||
                        fuzzyMatch(item.subject, query) ||
                        fuzzyMatch(item.instructor, query)
                      );
                    });

                    searchMatchedItems.forEach(item => {
                      const hasG = isValidHttpUrl(item.topic.gdoc);
                      const hasN = isValidHttpUrl(item.topic.nlm);
                      if ((hasG || hasN) && !(hasG && hasN)) partialCount += 1;
                      else if (!hasG && !hasN) noneCount += 1;
                    });

                    const filteredItems = searchMatchedItems.filter(item => matchesTopicFilters(item.topic));
                    if (filteredItems.length > 0) {
                      blockTotal += 1;
                      partCount += filteredItems.length;
                      topicTotal += filteredItems.length;
                    }
                    return { ...block, items: filteredItems };
                  })
                  .filter(block => block.items.length > 0);
                return { ...part, visibleCount: partCount, blocks: filteredBlocks };
              })
              .filter(part => part.blocks.length > 0);

            return {
              filteredParts: parts,
              totalSystemTopics: topicTotal,
              totalSystemBlocks: blockTotal,
              systemStatusCounts: { partialCount, noneCount }
            };
          }, [hydratedParts, debouncedSearch, activePart, onlyBookmarked, bookmarkedIds, matchesTopicFilters]);

          const activeStatusCounts = viewMode === 'systems' ? systemStatusCounts : subjectStatusCounts;

          const visibleCardIds = useMemo(() => {
            if (viewMode === 'systems') {
              return filteredParts.flatMap(part => part.blocks.map(block => block.id));
            }
            return filteredData.flatMap(subj =>
              subj.sections.map(sec => makeSectionAnchor(subj.subject, sec.instructor))
            );
          }, [viewMode, filteredData, filteredParts]);

          const allVisibleCollapsed = visibleCardIds.length > 0 && visibleCardIds.every(id => collapsedGroups.has(id));

          const toggleGroupCollapsed = useCallback((cardId) => {
            setCollapsedGroups(prev => {
              const next = new Set(prev);
              if (next.has(cardId)) next.delete(cardId);
              else next.add(cardId);
              return next;
            });
          }, []);

          const handleToggleCollapseAll = useCallback(() => {
            setCollapsedGroups(prev => {
              const next = new Set(prev);
              if (visibleCardIds.length > 0 && visibleCardIds.every(id => next.has(id))) {
                visibleCardIds.forEach(id => next.delete(id));
              } else {
                visibleCardIds.forEach(id => next.add(id));
              }
              return next;
            });
          }, [visibleCardIds]);

          const handleJumpToAnchor = useCallback((anchorId) => {
            if (!anchorId) return;
            setCollapsedGroups(prev => {
              if (!prev.has(anchorId)) return prev;
              const next = new Set(prev);
              next.delete(anchorId);
              return next;
            });
            setActiveAnchorId(anchorId);
            requestAnimationFrame(() => {
              const el = document.getElementById(anchorId);
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          }, []);

          // Scrollspy & Back-to-top visibility
          useEffect(() => {
            let rafId = null;

            const updateScrollState = () => {
              rafId = null;
              const y = window.scrollY || window.pageYOffset || 0;
              setShowBackToTop(y > 420);

              const cards = Array.from(document.querySelectorAll('.lecture-group[id]'));
              if (cards.length === 0) {
                setActiveAnchorId(prev => prev === '' ? prev : '');
                return;
              }

              const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 24;
              let nextId = cards[0].id;
              if (atBottom) {
                nextId = cards[cards.length - 1].id;
              } else {
                const threshold = window.innerWidth >= 1024 ? 120 : 148;
                for (let i = 0; i < cards.length; i++) {
                  if (cards[i].getBoundingClientRect().top <= threshold) {
                    nextId = cards[i].id;
                  } else {
                    break;
                  }
                }
              }
              setActiveAnchorId(prev => prev === nextId ? prev : nextId);
            };

            const onScrollOrResize = () => {
              if (rafId !== null) return;
              rafId = requestAnimationFrame(updateScrollState);
            };

            updateScrollState();
            window.addEventListener('scroll', onScrollOrResize, { passive: true });
            window.addEventListener('resize', onScrollOrResize, { passive: true });
            return () => {
              if (rafId !== null) cancelAnimationFrame(rafId);
              window.removeEventListener('scroll', onScrollOrResize);
              window.removeEventListener('resize', onScrollOrResize);
            };
          }, [viewMode, activeSubject, activePart, debouncedSearch, onlyBookmarked, statusFilter]);

          // Keep active sidebar jump link visible inside sticky sidebar
          useEffect(() => {
            const sidebar = sidebarRef.current;
            if (!sidebar || !activeAnchorId || window.innerWidth < 1024) return;
            const activeLink = sidebar.querySelector('.sidebar-jump-link.active');
            if (!activeLink) return;
            const linkTop = activeLink.offsetTop;
            const linkBottom = linkTop + activeLink.offsetHeight;
            const viewTop = sidebar.scrollTop;
            const viewBottom = viewTop + sidebar.clientHeight;
            if (linkTop < viewTop + 12) {
              sidebar.scrollTop = Math.max(0, linkTop - 16);
            } else if (linkBottom > viewBottom - 12) {
              sidebar.scrollTop = linkBottom - sidebar.clientHeight + 16;
            }
          }, [activeAnchorId]);

          const renderResourceButtons = (topic, realSubjectIdx, realSectionIdx) => {
            const hasG = isValidHttpUrl(topic.gdoc);
            const hasN = isValidHttpUrl(topic.nlm);

            return (
              <div className="topic-actions">
                <div className="action-slot gdoc-slot">
                  {hasG ? (
                    <div className="action-group gdoc">
                      <a href={topic.gdoc} target="_blank" rel="noopener noreferrer" className="action-link gdoc" onClick={() => handleResourceClick('gdoc', topic.title, topic.id)}>
                        <IconFileText size={12} /> <span>Docs</span>
                      </a>
                      <button
                        type="button"
                        className={`copy-btn ${copiedId === `${topic.id}-g` ? 'copied' : ''}`}
                        onClick={() => handleCopy(topic.gdoc, `${topic.id}-g`)}
                        aria-label="Copy Google Docs link"
                        title="Copy link"
                      >
                        {copiedId === `${topic.id}-g` ? <IconCheck size={12} /> : <IconCopy size={12} />}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="add-link-btn"
                      onClick={() => {
                        setNewUrlInput("");
                        setLinkError("");
                        setLinkModal({
                          isOpen: true, topicId: topic.id, type: 'gdoc',
                          subjectIdx: realSubjectIdx,
                          sectionIdx: realSectionIdx
                        });
                      }}
                    >
                      <IconPlus size={12} /> Add Docs
                    </button>
                  )}
                </div>

                { (hasN || topic.nlm !== undefined) && (
                  <div className="action-slot nlm-slot">
                    {hasN ? (
                      <div className="action-group nlm">
                        <a href={topic.nlm} target="_blank" rel="noopener noreferrer" className="action-link nlm" onClick={() => handleResourceClick('notebook_lm', topic.title, topic.id)}>
                          <IconBookOpen size={12} /> <span>NotebookLM</span>
                        </a>
                        <button
                          type="button"
                          className={`copy-btn ${copiedId === `${topic.id}-n` ? 'copied' : ''}`}
                          onClick={() => handleCopy(topic.nlm, `${topic.id}-n`)}
                          aria-label="Copy NotebookLM link"
                          title="Copy link"
                        >
                          {copiedId === `${topic.id}-n` ? <IconCheck size={12} /> : <IconCopy size={12} />}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="add-link-btn"
                        onClick={() => {
                          setNewUrlInput("");
                          setLinkError("");
                          setLinkModal({
                            isOpen: true, topicId: topic.id, type: 'nlm',
                            subjectIdx: realSubjectIdx,
                            sectionIdx: realSectionIdx
                          });
                        }}
                      >
                        <IconPlus size={12} /> Add Notebook
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          };

          const renderJumpSelect = (className) => {
            if (visibleCardIds.length === 0) return null;
            const placeholderLabel = viewMode === 'systems'
              ? `Jump (${visibleCardIds.length} ${visibleCardIds.length === 1 ? 'block' : 'blocks'})`
              : `Jump (${visibleCardIds.length} ${visibleCardIds.length === 1 ? 'lecturer' : 'lecturers'})`;

            return (
              <select
                className={`jump-select ${className}`}
                value=""
                onChange={e => handleJumpToAnchor(e.target.value)}
                aria-label={viewMode === 'systems' ? 'Jump to block' : 'Jump to lecturer'}
              >
                <option value="" disabled>{placeholderLabel}</option>
                {viewMode === 'subjects' ? (
                  filteredData.map(subj => {
                    const opts = subj.sections.map(sec => {
                      const anchorId = makeSectionAnchor(subj.subject, sec.instructor);
                      return (
                        <option key={anchorId} value={anchorId}>
                          {sec.instructor} ({sec.topics.length})
                        </option>
                      );
                    });
                    return activeSubject === "All" ? (
                      <optgroup key={subj.subject} label={subj.subject}>{opts}</optgroup>
                    ) : opts;
                  })
                ) : (
                  filteredParts.map(part => {
                    const opts = part.blocks.map(block => (
                      <option key={block.id} value={block.id}>
                        {block.number != null ? `${String(block.number).padStart(2, '0')} · ` : ''}{block.title}
                      </option>
                    ));
                    return activePart === "All" ? (
                      <optgroup key={part.id} label={part.shortTitle}>{opts}</optgroup>
                    ) : opts;
                  })
                )}
              </select>
            );
          };

          const isEmptyResult = viewMode === 'systems' ? filteredParts.length === 0 : filteredData.length === 0;

          return (
            <div className="app-shell">
              {/* ─── STICKY TOP BAR ─── */}
              <header className="topbar">
                <div className="topbar-inner">
                  <div className="topbar-left">
                    <h1 className="brand-title" onClick={handleLogoClick}>MedVault</h1>
                    <div className="view-toggle" role="tablist" aria-label="View mode">
                      <button
                        id="view-subjects"
                        type="button"
                        role="tab"
                        aria-selected={viewMode === 'subjects'}
                        className={`view-toggle-btn ${viewMode === 'subjects' ? 'active' : ''}`}
                        onClick={() => handleViewModeChange('subjects')}
                      >
                        <IconBookOpen size={13} />
                        <span>By Subject</span>
                      </button>
                      <button
                        id="view-systems"
                        type="button"
                        role="tab"
                        aria-selected={viewMode === 'systems'}
                        className={`view-toggle-btn ${viewMode === 'systems' ? 'active' : ''}`}
                        onClick={() => handleViewModeChange('systems')}
                      >
                        <IconLayers size={13} />
                        <span>By System</span>
                      </button>
                    </div>
                  </div>

                  <div className="topbar-search">
                    <div className="search-container">
                      <IconSearch size={15} className="search-icon" />
                      <input
                        id="search-input"
                        ref={searchRef}
                        type="text"
                        placeholder={viewMode === 'systems' ? "Search lectures, blocks, or lecturers…" : "Search lectures or lecturers…"}
                        className="search-input"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        autoComplete="off"
                      />
                      {searchTerm && (
                        <button
                          type="button"
                          className="search-clear"
                          onClick={() => { setSearchTerm(""); searchRef.current?.focus(); }}
                          aria-label="Clear search"
                        >
                          <IconX size={13} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="topbar-actions">
                    <button id="request-update-btn" type="button" className="text-btn" onClick={() => setIsRequestOpen(true)}>
                      Request
                    </button>
                    <button id="changelog-btn" type="button" className="text-btn" onClick={() => setIsChangelogOpen(true)}>
                      Changelog
                    </button>
                    <button
                      id="theme-toggle"
                      type="button"
                      className="icon-toggle"
                      onClick={toggleTheme}
                      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    >
                      {theme === 'light' ? <IconMoon size={16} /> : <IconSun size={16} />}
                    </button>
                  </div>
                </div>
              </header>

              {/* ─── MOBILE / TABLET STICKY NAV (< 1024px) ─── */}
              <div className="mobile-sticky-bar">
                <div className="mobile-sticky-top">
                  <div className="view-toggle" role="tablist" aria-label="View mode">
                    <button
                      id="mobile-view-subjects"
                      type="button"
                      role="tab"
                      aria-selected={viewMode === 'subjects'}
                      className={`view-toggle-btn ${viewMode === 'subjects' ? 'active' : ''}`}
                      onClick={() => handleViewModeChange('subjects')}
                    >
                      <IconBookOpen size={13} />
                      <span>By Subject</span>
                    </button>
                    <button
                      id="mobile-view-systems"
                      type="button"
                      role="tab"
                      aria-selected={viewMode === 'systems'}
                      className={`view-toggle-btn ${viewMode === 'systems' ? 'active' : ''}`}
                      onClick={() => handleViewModeChange('systems')}
                    >
                      <IconLayers size={13} />
                      <span>By System</span>
                    </button>
                  </div>
                  {renderJumpSelect("mobile-jump-select")}
                </div>

                <nav className="mobile-nav" aria-label={viewMode === 'subjects' ? 'Filter by subject' : 'Filter by curriculum part'}>
                  <div className="mobile-nav-inner">
                    {viewMode === 'subjects' ? (
                      <>
                        <button
                          type="button"
                          className={`mobile-tab ${activeSubject === "All" ? "active" : ""}`}
                          onClick={() => handleSelectSubject("All")}
                        >
                          All <span className="mobile-tab-count">{subjectTotals.all}</span>
                        </button>
                        {data.map(subj => {
                          const m = getSubjectMeta(subj.subject);
                          const on = activeSubject === subj.subject;
                          return (
                            <button
                              key={subj.subject}
                              type="button"
                              className={`mobile-tab ${on ? "active" : ""}`}
                              onClick={() => handleSelectSubject(subj.subject)}
                            >
                              <span className={`subj-dot ${m.key}`} aria-hidden="true"></span>
                              {m.short}
                            </button>
                          );
                        })}
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className={`mobile-tab ${activePart === "All" ? "active" : ""}`}
                          onClick={() => handleSelectPart("All")}
                        >
                          All Parts <span className="mobile-tab-count">{totalPartsTopics}</span>
                        </button>
                        {hydratedParts.map(part => {
                          const on = activePart === part.id;
                          return (
                            <button
                              key={part.id}
                              type="button"
                              className={`mobile-tab ${on ? "active" : ""}`}
                              onClick={() => handleSelectPart(part.id)}
                            >
                              <span className={`subj-dot ${part.accentKey}`} aria-hidden="true"></span>
                              {part.shortTitle}
                            </button>
                          );
                        })}
                      </>
                    )}
                  </div>
                </nav>
              </div>

              {/* ─── TWO-PANE WORKSPACE ─── */}
              <div className="workspace">
                <aside ref={sidebarRef} className="sidebar" aria-label="Archive navigation">
                  {viewMode === 'subjects' ? (
                    <>
                      <div className="sidebar-section">
                        <div className="sidebar-label">Departments</div>
                        <ul className="sidebar-list">
                          <li>
                            <button
                              id="filter-all"
                              type="button"
                              className={`sidebar-item ${activeSubject === "All" ? "active" : ""}`}
                              onClick={() => handleSelectSubject("All")}
                            >
                              <span className="sidebar-item-label">All Subjects</span>
                              <span className="sidebar-count">{subjectTotals.all}</span>
                            </button>
                          </li>
                          {data.map(subj => {
                            const m = getSubjectMeta(subj.subject);
                            const on = activeSubject === subj.subject;
                            return (
                              <li key={subj.subject}>
                                <button
                                  id={`filter-${m.key}`}
                                  type="button"
                                  className={`sidebar-item ${on ? "active" : ""}`}
                                  onClick={() => handleSelectSubject(subj.subject)}
                                >
                                  <span className="sidebar-item-main">
                                    <span className={`subj-dot ${m.key}`} aria-hidden="true"></span>
                                    <span className="sidebar-item-label">{subj.subject}</span>
                                  </span>
                                  <span className="sidebar-count">{subjectTotals.bySubject[subj.subject] || 0}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {filteredData.length > 0 && (() => {
                        const totalLecturers = filteredData.reduce((acc, subj) => acc + subj.sections.length, 0);
                        return (
                          <div className="sidebar-section sidebar-jump-section">
                            <div className="sidebar-label">Lecturers ({totalLecturers})</div>
                            <ul className="sidebar-jump-list">
                              {filteredData.map(subj => (
                                <React.Fragment key={subj.subject}>
                                  {activeSubject === "All" && (
                                    <li className="sidebar-jump-group">{subj.subject}</li>
                                  )}
                                   {subj.sections.map(sec => {
                                     const anchorId = makeSectionAnchor(subj.subject, sec.instructor);
                                     const isActiveJump = activeAnchorId === anchorId;
                                     return (
                                       <li key={anchorId}>
                                         <a
                                           href={`#${anchorId}`}
                                           className={`sidebar-jump-link ${isActiveJump ? 'active' : ''}`}
                                           aria-current={isActiveJump ? 'location' : undefined}
                                           onClick={e => { e.preventDefault(); handleJumpToAnchor(anchorId); }}
                                         >
                                           <span className="jump-title">{sec.instructor}</span>
                                           <span className="sidebar-count">{sec.topics.length}</span>
                                         </a>
                                       </li>
                                     );
                                   })}
                                </React.Fragment>
                              ))}
                            </ul>
                          </div>
                        );
                      })()}
                    </>
                  ) : (
                    <>
                      <div className="sidebar-section">
                        <div className="sidebar-label">Curriculum</div>
                        <ul className="sidebar-list">
                          <li>
                            <button
                              id="filter-parts-all"
                              type="button"
                              className={`sidebar-item ${activePart === "All" ? "active" : ""}`}
                              onClick={() => handleSelectPart("All")}
                            >
                              <span className="sidebar-item-label">All Parts</span>
                              <span className="sidebar-count">{totalPartsTopics}</span>
                            </button>
                          </li>
                          {hydratedParts.map(part => {
                            const on = activePart === part.id;
                            return (
                              <li key={part.id}>
                                <button
                                  id={`filter-${part.id}`}
                                  type="button"
                                  className={`sidebar-item ${on ? "active" : ""}`}
                                  onClick={() => handleSelectPart(part.id)}
                                >
                                  <span className="sidebar-item-main">
                                    <span className={`subj-dot ${part.accentKey}`} aria-hidden="true"></span>
                                    <span className="sidebar-item-label">{part.shortTitle}</span>
                                  </span>
                                  <span className="sidebar-count">{part.totalCount}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {filteredParts.length > 0 && (
                        <div className="sidebar-section sidebar-jump-section">
                          <div className="sidebar-label">Blocks ({totalSystemBlocks})</div>
                          <ul className="sidebar-jump-list">
                            {filteredParts.flatMap(part => part.blocks).map(block => {
                              const isActiveJump = activeAnchorId === block.id;
                              return (
                                <li key={block.id}>
                                  <a
                                    href={`#${block.id}`}
                                    className={`sidebar-jump-link ${isActiveJump ? 'active' : ''}`}
                                    aria-current={isActiveJump ? 'location' : undefined}
                                    onClick={e => { e.preventDefault(); handleJumpToAnchor(block.id); }}
                                  >
                                    {block.number != null && (
                                      <span className="jump-num">{String(block.number).padStart(2, '0')}</span>
                                    )}
                                    <span className="jump-title">{block.title}</span>
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </>
                  )}
                </aside>

                <main className="main-column">
                  <div className="archive-bar">
                    <div className="archive-bar-left">
                      <span className="archive-summary">
                        {viewMode === 'systems'
                          ? `${totalSystemBlocks} ${totalSystemBlocks === 1 ? 'Block' : 'Blocks'} · ${totalSystemTopics} Topics`
                          : `${totalTopics} Topics`}
                      </span>
                      {renderJumpSelect("tablet-jump-select")}
                    </div>
                    <div className="archive-controls" role="group" aria-label="Lecture filters and view options">
                      <button
                        type="button"
                        className={`filter-chip pin-chip ${onlyBookmarked ? 'active' : ''}`}
                        aria-pressed={onlyBookmarked}
                        onClick={handleToggleOnlyBookmarked}
                      >
                        <IconBookmark size={12} filled={onlyBookmarked} />
                        <span>Pinned</span>
                        {bookmarkedIds.size > 0 && <span className="filter-chip-count">{bookmarkedIds.size}</span>}
                      </button>
                      <button
                        type="button"
                        className={`filter-chip ${statusFilter === 'partial' ? 'active' : ''}`}
                        aria-pressed={statusFilter === 'partial'}
                        onClick={() => handleToggleStatusFilter('partial')}
                      >
                        <span className="status-dot partial" aria-hidden="true"></span>
                        <span>Partial</span>
                        <span className="filter-chip-count">{activeStatusCounts.partialCount}</span>
                      </button>
                      <button
                        type="button"
                        className={`filter-chip ${statusFilter === 'none' ? 'active' : ''}`}
                        aria-pressed={statusFilter === 'none'}
                        onClick={() => handleToggleStatusFilter('none')}
                      >
                        <span className="status-dot none" aria-hidden="true"></span>
                        <span>No links</span>
                        <span className="filter-chip-count">{activeStatusCounts.noneCount}</span>
                      </button>
                      {!isSearching && visibleCardIds.length > 1 && (
                        <button
                          type="button"
                          className="collapse-all-btn"
                          onClick={handleToggleCollapseAll}
                        >
                          {allVisibleCollapsed ? 'Expand all' : 'Collapse all'}
                        </button>
                      )}
                    </div>
                  </div>

                  {isEmptyResult ? (
                    <div className="empty-state">
                      <div className="empty-state-icon">
                        {onlyBookmarked && bookmarkedIds.size === 0 ? <IconBookmark size={30} /> : <IconSearch size={32} />}
                      </div>
                      <h3>{onlyBookmarked && bookmarkedIds.size === 0 ? 'No pinned lectures yet' : 'No lectures match'}</h3>
                      <p>
                        {onlyBookmarked && bookmarkedIds.size === 0
                          ? 'Tap the bookmark icon on any lecture to pin it for exam review.'
                          : 'Try clearing your search or adjusting your active filters.'}
                      </p>
                      {(isSearching || onlyBookmarked || statusFilter !== 'all') && (
                        <button type="button" className="btn btn-ghost empty-reset-btn" onClick={handleResetFilters}>
                          Reset filters
                        </button>
                      )}
                    </div>
                  ) : viewMode === 'subjects' ? (
                    filteredData.map(subject => (
                        <section key={subject.subject} className="group-section">
                          <div className="section-heading-row">
                            <h2 className="section-heading">{subject.subject}</h2>
                            <span className="section-count">{subject.totalCount} lectures</span>
                          </div>

                          <div className="group-stack">
                            {subject.sections.map(section => {
                              const realSubjectIdx = data.findIndex(d => d.subject === subject.subject);
                              const realSectionIdx = realSubjectIdx > -1 ? data[realSubjectIdx].sections.findIndex(s => s.instructor === section.instructor) : -1;
                              const cardId = makeSectionAnchor(subject.subject, section.instructor);
                              const isCollapsed = !isSearching && collapsedGroups.has(cardId);

                              return (
                                <div key={section.instructor} id={cardId} className="lecture-group">
                                  <button
                                    type="button"
                                    className={`group-card-header ${isCollapsed ? 'collapsed' : ''}`}
                                    aria-expanded={!isCollapsed}
                                    onClick={() => toggleGroupCollapsed(cardId)}
                                  >
                                    <h3 className="group-card-title">{section.instructor}</h3>
                                    <span className="group-card-right">
                                      <span className="group-card-count">{section.topics.length}</span>
                                      <IconChevronDown size={14} className="group-chevron" />
                                    </span>
                                  </button>

                                  {!isCollapsed && (
                                    <div className="topic-rows">
                                      {section.topics.map(topic => {
                                        const hasG = isValidHttpUrl(topic.gdoc);
                                        const hasN = isValidHttpUrl(topic.nlm);
                                        const isIncomplete = !(hasG && hasN);
                                        const dot = (hasG || hasN) ? 'partial' : 'none';
                                        const dotLabel = hasG ? 'Missing NotebookLM' : hasN ? 'Missing Docs' : 'No links yet';
                                        const isPinned = bookmarkedIds.has(topic.id);

                                        return (
                                          <div key={topic.id} className="topic-row topic-item">
                                            <div className="topic-main">
                                              <button
                                                type="button"
                                                className={`bookmark-btn ${isPinned ? 'pinned' : ''}`}
                                                onClick={() => toggleBookmark(topic.id)}
                                                aria-label={isPinned ? `Unpin ${topic.title}` : `Pin ${topic.title} for review`}
                                                aria-pressed={isPinned}
                                                title={isPinned ? 'Pinned for review' : 'Pin for review'}
                                              >
                                                <IconBookmark size={13} filled={isPinned} />
                                              </button>
                                              {isIncomplete && (
                                                <span className={`status-dot ${dot}`} title={dotLabel} aria-label={dotLabel}></span>
                                              )}
                                              <span className="topic-name">{topic.title}</span>
                                            </div>
                                            {renderResourceButtons(topic, realSubjectIdx, realSectionIdx)}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </section>
                    ))
                  ) : (
                    filteredParts.map(part => (
                      <section key={part.id} className="group-section">
                        <div className="section-heading-row">
                          <h2 className="section-heading">{part.title}</h2>
                          <span className="section-count">{part.visibleCount} lectures</span>
                        </div>

                        <div className="group-stack">
                          {part.blocks.map(block => {
                            const isCollapsed = !isSearching && collapsedGroups.has(block.id);
                            return (
                              <div key={block.id} id={block.id} className="lecture-group">
                                <button
                                  type="button"
                                  className={`group-card-header ${isCollapsed ? 'collapsed' : ''}`}
                                  aria-expanded={!isCollapsed}
                                  onClick={() => toggleGroupCollapsed(block.id)}
                                >
                                  <div className="group-card-main">
                                    {block.number != null && (
                                      <span className="block-num">{String(block.number).padStart(2, '0')}</span>
                                    )}
                                    <h3 className="group-card-title">{block.title}</h3>
                                  </div>
                                  <span className="group-card-right">
                                    <span className="group-card-count">{block.items.length}</span>
                                    <IconChevronDown size={14} className="group-chevron" />
                                  </span>
                                </button>

                                {!isCollapsed && (
                                  <div className="topic-rows">
                                    {block.items.map(item => {
                                      const { topic, subjectKey, subjectShort, instructor, subjectIdx, sectionIdx } = item;
                                      const hasG = isValidHttpUrl(topic.gdoc);
                                      const hasN = isValidHttpUrl(topic.nlm);
                                      const isIncomplete = !(hasG && hasN);
                                      const dot = (hasG || hasN) ? 'partial' : 'none';
                                      const dotLabel = hasG ? 'Missing NotebookLM' : hasN ? 'Missing Docs' : 'No links yet';
                                      const isPinned = bookmarkedIds.has(topic.id);

                                      return (
                                        <div key={topic.id} className="topic-row topic-item">
                                          <div className="topic-main">
                                            <button
                                              type="button"
                                              className={`bookmark-btn ${isPinned ? 'pinned' : ''}`}
                                              onClick={() => toggleBookmark(topic.id)}
                                              aria-label={isPinned ? `Unpin ${topic.title}` : `Pin ${topic.title} for review`}
                                              aria-pressed={isPinned}
                                              title={isPinned ? 'Pinned for review' : 'Pin for review'}
                                            >
                                              <IconBookmark size={13} filled={isPinned} />
                                            </button>
                                            {isIncomplete && (
                                              <span className={`status-dot ${dot}`} title={dotLabel} aria-label={dotLabel}></span>
                                            )}
                                            <div className="topic-text">
                                              <span className="topic-name">{topic.title}</span>
                                              <span className="topic-submeta">
                                                <span className={`subject-chip ${subjectKey}`}>{subjectShort}</span>
                                                <span className="meta-sep" aria-hidden="true">·</span>
                                                <span className="topic-instructor">{instructor}</span>
                                              </span>
                                            </div>
                                          </div>
                                          {renderResourceButtons(topic, subjectIdx, sectionIdx)}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    ))
                  )}

                  <footer className="footer">
                    <p className="footer-text">
                      MedVault · Pathology, Pharmacology, Haematology & Microbiology ·{' '}
                      <a href="https://github.com/veeohdi/lectures" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
                    </p>
                  </footer>
                </main>
              </div>

              {/* ─── LINK MODAL ─── */}
              <AnimatePresence>
                {linkModal.isOpen && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={e => e.target === e.currentTarget && closeLinkModal()}>
                    <motion.div
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="link-modal-title"
                      initial={{ scale: 0.97, y: 8 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.97, y: 8 }}
                      transition={{ duration: 0.16 }}
                      className="modal-panel"
                    >
                      <div className="modal-header">
                        <h3 id="link-modal-title" className="modal-title">Add {linkModal.type === 'gdoc' ? 'Google Docs' : 'NotebookLM'} link</h3>
                        <button type="button" className="modal-close" onClick={closeLinkModal} aria-label="Close"><IconX size={15} /></button>
                      </div>
                      <form className="modal-body modal-stack" onSubmit={e => { e.preventDefault(); handleSaveLink(); }} noValidate>
                        <p className="modal-desc">Paste the URL below to attach it to this lecture (saved locally in this browser).</p>
                        <input
                          autoFocus
                          type="url"
                          value={newUrlInput}
                          onChange={e => { setNewUrlInput(e.target.value); if (linkError) setLinkError(''); }}
                          className="field-input"
                          placeholder="https://…"
                          id="link-url-input"
                        />
                        {linkError && <p className="form-error" role="alert">{linkError}</p>}
                        <div className="modal-actions">
                          <button type="button" className="btn btn-ghost" onClick={closeLinkModal}>Cancel</button>
                          <button type="submit" className="btn btn-primary">Save link</button>
                        </div>
                      </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ─── CHANGELOG MODAL ─── */}
              <AnimatePresence>
                {isChangelogOpen && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={e => e.target === e.currentTarget && setIsChangelogOpen(false)}>
                    <motion.div
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="changelog-modal-title"
                      initial={{ scale: 0.97, y: 8 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.97, y: 8 }}
                      transition={{ duration: 0.16 }}
                      className="modal-panel wide"
                    >
                      <div className="modal-header">
                        <h2 id="changelog-modal-title" className="modal-title">Changelog</h2>
                        <button type="button" className="modal-close" onClick={() => setIsChangelogOpen(false)} aria-label="Close"><IconX size={15} /></button>
                      </div>
                      <div className="modal-body">
                        {isLoadingCommits && <div className="loader-container"><div className="loader"></div><p className="loader-text">Loading updates from GitHub…</p></div>}
                        {commitError && <p className="error-text">{commitError}</p>}
                        {!isLoadingCommits && !commitError && apiCommits.length === 0 && <p className="muted-text">No recent updates found.</p>}
                        {!isLoadingCommits && !commitError && apiCommits.length > 0 && (
                          <div className="timeline">
                            {apiCommits.map(log => (
                              <div key={log.sha} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-meta">
                                  <span className="timeline-date">{log.date}</span>
                                  <a href={log.url} target="_blank" rel="noopener noreferrer" className="timeline-link">commit</a>
                                </div>
                                <ul className="timeline-changes">
                                  {log.changes.map((c, i) => <li key={i} className="timeline-change">{c}</li>)}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ─── REQUEST UPDATE MODAL ─── */}
              <AnimatePresence>
                {isRequestOpen && <RequestUpdateModal onClose={() => setIsRequestOpen(false)} showToast={showToast} />}
              </AnimatePresence>

              {/* ─── EASTER EGG MODAL ─── */}
              <AnimatePresence>
                {easterEggFound && <EasterEggModal onClose={() => setEasterEggFound(false)} />}
              </AnimatePresence>

              {/* ─── BACK TO TOP ─── */}
              <button
                type="button"
                className={`back-to-top ${showBackToTop ? 'visible' : 'hidden'}`}
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to top"
              >
                <IconArrowUp size={16} />
              </button>

              {/* ─── TOAST ─── */}
              <div className={`toast ${toast.visible ? 'visible' : 'hidden'}`} role="status" aria-live="polite">
                <IconCheck size={14} className="toast-icon" />
                <span>{toast.message}</span>
              </div>
            </div>
          );
        }

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);
