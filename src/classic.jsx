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

        /* ─── SVG ICONS ─── */
        const Icon = ({ children, size = 24, className = "", style }) => (
          <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>{children}</svg>
        );

        const IconSearch = (p) => <Icon {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></Icon>;
        const IconFileText = (p) => <Icon {...p}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></Icon>;
        const IconBookOpen = (p) => <Icon {...p}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></Icon>;
        const IconPlus = (p) => <Icon {...p}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></Icon>;
        const IconExternalLink = (p) => <Icon {...p}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></Icon>;
        const IconX = (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Icon>;
        const IconCopy = (p) => <Icon {...p}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></Icon>;
        const IconCheck = (p) => <Icon {...p}><polyline points="20 6 9 17 4 12"/></Icon>;
        const IconHistory = (p) => <Icon {...p}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></Icon>;
        const IconMessageCircle = (p) => <Icon {...p}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></Icon>;

        // Sun icon for light mode
        const IconSun = (p) => <Icon {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></Icon>;

        // Moon icon for dark mode
        const IconMoon = (p) => <Icon {...p}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></Icon>;

        // Subject icons
        const IconMicroscope = (p) => <Icon {...p}><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></Icon>;
        const IconBeaker = (p) => <Icon {...p}><path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/></Icon>;
        const IconDroplet = (p) => <Icon {...p}><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></Icon>;
        const IconShieldAlert = (p) => <Icon {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></Icon>;
        const IconPill = (p) => <Icon {...p}><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></Icon>;
        const IconLayers = (p) => <Icon {...p}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></Icon>;
        const IconActivity = (p) => <Icon {...p}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></Icon>;

        /* ─── SUBJECT METADATA ─── */
        const SUBJECT_META = {
          "Anatomical Pathology": { key: "pathology", short: "AP", icon: IconMicroscope },
          "Chemical Pathology":   { key: "chemistry", short: "CP", icon: IconBeaker },
          "Haematology":          { key: "haematology", short: "Haem", icon: IconDroplet },
          "Medical Microbiology": { key: "microbiology", short: "Micro", icon: IconShieldAlert },
          "Pharmacology":         { key: "pharmacology", short: "Pharm", icon: IconPill },
        };

        const PART_ICON_MAP = {
          layers: IconLayers,
          droplet: IconDroplet,
          activity: IconActivity,
          shield: IconShieldAlert,
          book: IconBookOpen,
        };

        const getSubjectMeta = (name) =>
          SUBJECT_META[name] || { key: "pathology", short: name, icon: IconBookOpen };


        const ANIM_FULL_SEC = {
          initial: { opacity: 0, y: 50, scale: 0.95 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, margin: "0px 0px -40px 0px" }
        };
        const ANIM_TOPIC = { initial: { opacity: 0, x: -6 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0 } };
        const ANIM_EXIT = { opacity: 0, scale: 0.96 };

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
              ?.setAttribute('content', next === 'dark' ? '#08080f' : '#d8dce6');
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
              // Play a fun little haptic if on mobile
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
            } catch (err) {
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
                initial={{ scale: 0.94, y: 12 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, y: 12 }}
                transition={{ type: "spring", damping: 28, stiffness: 380 }}
                className="modal-panel"
              >
                <div className="glass-bg" aria-hidden="true"></div>
                <div className="modal-header">
                  <h2 id="easter-egg-title" className="modal-title">🎉 You found a secret!</h2>
                  <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><IconX size={15} /></button>
                </div>
                <div className="modal-body" style={{ textAlign: 'center' }}>
                  <p style={{ marginBottom: '16px', lineHeight: 1.5 }}>You've uncovered one of the hidden Easter Eggs! If you'd like to let the creator know you found it, enter your name below.</p>
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <input
                      type="text"
                      className="link-input"
                      style={{ marginBottom: 0 }}
                      placeholder="Your name (optional)"
                      value={name}
                      onChange={e => { setName(e.target.value); if (errorMsg) setErrorMsg(''); }}
                      disabled={isSubmitting || isSent}
                    />
                    {errorMsg && <p className="form-error" role="alert">{errorMsg}</p>}
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting || isSent}>
                      {isSent ? 'Sent! 🎉' : isSubmitting ? 'Sending...' : 'Let them know!'}
                    </button>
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
            { value: 'new_topic', label: '📚 Request a new topic' },
            { value: 'update_existing', label: '🔄 Update an existing topic' },
            { value: 'add_notebook', label: '📓 Add NotebookLM link' },
            { value: 'report_issue', label: '🐛 Report an issue' },
            { value: 'other', label: '💬 Other feedback' },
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
                showToast('Request submitted! 🎉');
                closeTimer.current = setTimeout(() => onClose(), 1200);
              } else {
                setErrorMsg('Error — please try again.');
              }
            } catch (err) {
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
                initial={{ scale: 0.94, y: 12 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, y: 12 }}
                transition={{ type: "spring", damping: 28, stiffness: 380 }}
                className="modal-panel wide"
              >
                <div className="glass-bg" aria-hidden="true"></div>
                <div className="modal-header">
                  <h2 id="request-modal-title" className="modal-title"><IconMessageCircle size={18} style={{ color: 'var(--accent-active)' }} /> Request an Update</h2>
                  <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><IconX size={15} /></button>
                </div>
                <div className="modal-body">
                  {isSent ? (
                    <div className="request-success">
                      <div className="request-success-icon">✅</div>
                      <h3 className="request-success-title">Request Received!</h3>
                      <p className="request-success-text">We'll review your request and work on it soon.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="request-form">
                      <p className="request-form-desc">Missing a lecture or topic? Let us know what you'd like added or updated.</p>
                      
                      <div className="request-field">
                        <label className="request-label" htmlFor="req-name">Your name <span className="request-optional">(optional)</span></label>
                        <input
                          id="req-name"
                          type="text"
                          className="link-input"
                          placeholder="e.g. John"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          disabled={isSubmitting}
                          style={{ marginBottom: 0 }}
                        />
                      </div>

                      <div className="request-field">
                        <label className="request-label">What would you like?</label>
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
                            : reqType === 'update_existing' ? 'e.g. The Haematology lecture on Anaemias needs the Google Docs link'
                            : reqType === 'report_issue' ? 'Describe the issue you encountered...'
                            : 'Tell us more...'}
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
                          {isSubmitting ? 'Sending...' : 'Submit Request'}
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
          const [isNavStuck, setIsNavStuck] = useState(false);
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
          const navSentinelRef = useRef(null);
          const commitsLoadedRef = useRef(false);
          const { theme, toggle: toggleTheme } = useTheme();

          const { easterEggFound, setEasterEggFound, handleLogoClick } = useEasterEggs();

          // Debounce
          useEffect(() => {
            const timer = setTimeout(() => {
              if (searchTerm.trim().toLowerCase() === 'liquidglass') {
                setEasterEggFound(true);
                setSearchTerm("");
                setDebouncedSearch("");
                return;
              }
              setDebouncedSearch(searchTerm);
            }, 300);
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

          useEffect(() => {
            const el = navSentinelRef.current;
            if (!el || typeof IntersectionObserver === 'undefined') return;
            const obs = new IntersectionObserver(
              ([entry]) => setIsNavStuck(!entry.isIntersecting),
              { threshold: 0 }
            );
            obs.observe(el);
            return () => obs.disconnect();
          }, []);

          const scrollToNavTop = useCallback(() => {
            if (!isNavStuck || !navSentinelRef.current) return;
            const top = Math.max(0, navSentinelRef.current.getBoundingClientRect().top + window.scrollY - 8);
            window.scrollTo({ top, behavior: 'smooth' });
          }, [isNavStuck]);

          const handleViewModeChange = useCallback((next) => {
            setViewMode(next);
            safeSetStorage('medvault-view-mode', next);
            scrollToNavTop();
          }, [scrollToNavTop]);

          const handleSelectSubject = useCallback((subj) => {
            setActiveSubject(subj);
            scrollToNavTop();
          }, [scrollToNavTop]);

          const handleSelectPart = useCallback((partId) => {
            setActivePart(partId);
            scrollToNavTop();
          }, [scrollToNavTop]);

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
            const parts = curriculum.map(part => ({
              ...part,
              blocks: part.blocks.map(block => {
                const items = [];
                block.topicIds.forEach(id => {
                  const found = topicMap.get(id);
                  if (found) {
                    assignedIds.add(id);
                    items.push(found);
                  }
                });
                return { ...block, items };
              }).filter(block => block.items.length > 0),
            })).filter(part => part.blocks.length > 0);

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
                iconKey: 'book',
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

          // Atmosphere shift — set data-subject on root to trigger CSS color morph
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
            toastTimeout.current = setTimeout(() => setToast({ visible: false, message: '' }), 3000);
          }, []);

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
            showToast(`Linked to ${type === 'gdoc' ? 'Google Docs' : 'NotebookLM'}!`);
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
              showToast("Link copied!");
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
                topic_id: id,
                ui_version: 'classic',
                view_mode: viewMode,
              });
            }
          }, [viewMode]);

          const handleSwitchToNew = useCallback(() => {
            safeSetStorage('medvault-ui', 'new');
            let done = false;
            const finish = () => {
              if (done) return;
              done = true;
              window.location.href = './?ui=new';
            };
            if (typeof window !== 'undefined' && window.gtag) {
              window.gtag('event', 'ui_switch', {
                from_ui: 'classic',
                to_ui: 'new',
                transport_type: 'beacon',
                event_callback: finish,
              });
              setTimeout(finish, 180);
            } else {
              finish();
            }
          }, []);



          const { filteredData, totalTopics } = useMemo(() => {
            const query = (debouncedSearch || '').trim();

            let total = 0;
            const filtered = data
              .filter(s => activeSubject === "All" || s.subject === activeSubject)
              .map(s => {
                const mappedSections = s.sections
                  .map(sec => {
                    const filteredTopics = sec.topics.filter(t => fuzzyMatch(t.title, query));
                    total += filteredTopics.length;
                    return { ...sec, topics: filteredTopics };
                  })
                  .filter(sec => sec.topics.length > 0);
                return { ...s, sections: mappedSections };
              })
              .filter(s => s.sections.length > 0);

            return { filteredData: filtered, totalTopics: total };
          }, [data, debouncedSearch, activeSubject]);

          const { filteredParts, totalSystemTopics, totalSystemBlocks } = useMemo(() => {
            const query = (debouncedSearch || '').trim();
            let topicTotal = 0;
            let blockTotal = 0;

            const parts = hydratedParts
              .filter(part => activePart === "All" || part.id === activePart)
              .map(part => {
                const filteredBlocks = part.blocks
                  .map(block => {
                    const blockLabel = block.number != null ? `Block ${block.number} ${block.title}` : block.title;
                    const blockMatches = query ? fuzzyMatch(blockLabel, query) : false;
                    const filteredItems = (!query || blockMatches)
                      ? block.items
                      : block.items.filter(item =>
                          fuzzyMatch(item.topic.title, query) ||
                          fuzzyMatch(item.subject, query) ||
                          fuzzyMatch(item.instructor, query)
                        );
                    if (filteredItems.length > 0) {
                      blockTotal += 1;
                      topicTotal += filteredItems.length;
                    }
                    return { ...block, items: filteredItems };
                  })
                  .filter(block => block.items.length > 0);
                return { ...part, blocks: filteredBlocks };
              })
              .filter(part => part.blocks.length > 0);

            return { filteredParts: parts, totalSystemTopics: topicTotal, totalSystemBlocks: blockTotal };
          }, [hydratedParts, debouncedSearch, activePart]);

          const renderResourceButtons = (topic, realSubjectIdx, realSectionIdx) => {
            const hasG = isValidHttpUrl(topic.gdoc);
            const hasN = isValidHttpUrl(topic.nlm);
            const hasS = isValidHttpUrl(topic.slide);

            return (
              <div className="resource-buttons">
                {hasG ? (
                  <div className="resource-btn-group">
                    <a href={topic.gdoc} target="_blank" rel="noopener noreferrer" className="resource-link gdoc" onClick={() => handleResourceClick('gdoc', topic.title, topic.id)}>
                      <IconFileText size={13} /> Docs <IconExternalLink size={10} />
                    </a>
                    <button className="copy-btn gdoc" onClick={() => handleCopy(topic.gdoc, `${topic.id}-g`)} aria-label="Copy link">
                      {copiedId === `${topic.id}-g` ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    </button>
                  </div>
                ) : (
                  <button className="add-link-btn gdoc" onClick={() => {
                    setNewUrlInput("");
                    setLinkError("");
                    setLinkModal({
                      isOpen: true, topicId: topic.id, type: 'gdoc',
                      subjectIdx: realSubjectIdx,
                      sectionIdx: realSectionIdx
                    });
                  }}><IconPlus size={13} /> Add Docs</button>
                )}

                {hasS && (
                  <div className="resource-btn-group">
                    <a href={topic.slide} target="_blank" rel="noopener noreferrer" className="resource-link slide" onClick={() => handleResourceClick('slide', topic.title, topic.id)}>
                      <IconFileText size={13} /> Slides <IconExternalLink size={10} />
                    </a>
                    <button className="copy-btn slide" onClick={() => handleCopy(topic.slide, `${topic.id}-s`)} aria-label="Copy slides link">
                      {copiedId === `${topic.id}-s` ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    </button>
                  </div>
                )}

                {hasN ? (
                  <div className="resource-btn-group">
                    <a href={topic.nlm} target="_blank" rel="noopener noreferrer" className="resource-link nlm" onClick={() => handleResourceClick('notebook_lm', topic.title, topic.id)}>
                      <IconBookOpen size={13} /> NotebookLM <IconExternalLink size={10} />
                    </a>
                    <button className="copy-btn nlm" onClick={() => handleCopy(topic.nlm, `${topic.id}-n`)} aria-label="Copy link">
                      {copiedId === `${topic.id}-n` ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    </button>
                  </div>
                ) : (
                  topic.nlm !== undefined && (
                    <button className="add-link-btn nlm" onClick={() => {
                      setNewUrlInput("");
                      setLinkError("");
                      setLinkModal({
                        isOpen: true, topicId: topic.id, type: 'nlm',
                        subjectIdx: realSubjectIdx,
                        sectionIdx: realSectionIdx
                      });
                    }}><IconPlus size={13} /> Add Notebook</button>
                  )
                )}
              </div>
            );
          };

          const isEmptyResult = viewMode === 'systems' ? filteredParts.length === 0 : filteredData.length === 0;

          return (
            <div className="app-container">
              {/* ─── HEADER ─── */}
              <header className="header">
                <div className="header-top">
                  <div className="brand">
                    <h1 className="brand-title" onClick={handleLogoClick} style={{ cursor: 'pointer', userSelect: 'none' }}>MedVault</h1>
                    <div className="brand-subtitle">
                      <span className="brand-tagline">Pathology, Pharmacology, Haematology & Microbiology</span>
                      <span className="stat-badge">
                        <span className="stat-dot" aria-hidden="true"></span>
                        {viewMode === 'systems' ? `${totalSystemBlocks} Blocks · ${totalSystemTopics} Topics` : `${totalTopics} Topics`}
                      </span>
                    </div>
                    <div className="header-actions">
                      <button
                        id="switch-new-ui-btn"
                        type="button"
                        className="icon-btn"
                        onClick={handleSwitchToNew}
                      >
                        New Design
                      </button>
                      <button id="request-update-btn" className="icon-btn request-btn" onClick={() => setIsRequestOpen(true)}>
                        <IconMessageCircle size={14} /> Request Update
                      </button>
                      <button id="changelog-btn" className="icon-btn" onClick={() => setIsChangelogOpen(true)}>
                        <IconHistory size={14} /> Changelog
                      </button>
                      <button
                        id="theme-toggle"
                        className="icon-btn theme-toggle"
                        onClick={toggleTheme}
                        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                      >
                        {theme === 'light' ? <IconMoon size={17} /> : <IconSun size={17} />}
                      </button>
                    </div>
                  </div>

                  <div className="search-area">
                    <div className="search-container">
                      <IconSearch size={16} className="search-icon" />
                      <input
                        id="search-input"
                        ref={searchRef}
                        type="text"
                        placeholder={viewMode === 'systems' ? "Search lectures or blocks…" : "Search lectures…"}
                        className="search-input"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        autoComplete="off"
                      />
                      <span className="search-shortcut" aria-hidden="true">⌘K</span>
                    </div>
                  </div>
                </div>
              </header>

              {/* ─── PERSISTENT NAVIGATION BAR ─── */}
              <div ref={navSentinelRef} className="sticky-sentinel" aria-hidden="true"></div>
              <div className={`sticky-nav ${isNavStuck ? 'is-stuck' : ''}`}>
                <div className="sticky-nav-inner">
                  <div className="view-toggle" role="tablist" aria-label="View mode">
                    <button
                      id="view-subjects"
                      type="button"
                      role="tab"
                      aria-selected={viewMode === 'subjects'}
                      className={`view-toggle-btn ${viewMode === 'subjects' ? 'active' : ''}`}
                      onClick={() => handleViewModeChange('subjects')}
                    >
                      {viewMode === 'subjects' && (
                        <motion.span
                          layoutId="view-toggle-indicator"
                          className="view-toggle-indicator"
                          transition={{ type: "spring", stiffness: 450, damping: 34 }}
                        />
                      )}
                      <IconBookOpen size={14} />
                      By Subject
                    </button>
                    <button
                      id="view-systems"
                      type="button"
                      role="tab"
                      aria-selected={viewMode === 'systems'}
                      className={`view-toggle-btn ${viewMode === 'systems' ? 'active' : ''}`}
                      onClick={() => handleViewModeChange('systems')}
                    >
                      {viewMode === 'systems' && (
                        <motion.span
                          layoutId="view-toggle-indicator"
                          className="view-toggle-indicator"
                          transition={{ type: "spring", stiffness: 450, damping: 34 }}
                        />
                      )}
                      <IconLayers size={14} />
                      By System
                    </button>
                  </div>

                  <span className="sticky-nav-divider" aria-hidden="true"></span>

                  {viewMode === 'subjects' ? (
                    <nav className="filters" aria-label="Filter by subject">
                      <button
                        id="filter-all"
                        className={`filter-pill ${activeSubject === "All" ? "active active-all" : ""}`}
                        onClick={() => handleSelectSubject("All")}
                      >All Subjects</button>
                      {data.map(subj => {
                        const m = getSubjectMeta(subj.subject);
                        const on = activeSubject === subj.subject;
                        return (
                          <button
                            key={subj.subject}
                            id={`filter-${m.key}`}
                            className={`filter-pill ${on ? `active active-${m.key}` : ""}`}
                            onClick={() => handleSelectSubject(subj.subject)}
                          >
                            <span className="pill-dot" style={{ background: on ? 'currentColor' : `var(--accent-${m.key})` }} aria-hidden="true"></span>
                            {subj.subject}
                          </button>
                        );
                      })}
                    </nav>
                  ) : (
                    <nav className="filters" aria-label="Filter by curriculum part">
                      <button
                        id="filter-parts-all"
                        className={`filter-pill ${activePart === "All" ? "active active-all" : ""}`}
                        onClick={() => handleSelectPart("All")}
                      >All Parts</button>
                      {hydratedParts.map(part => {
                        const on = activePart === part.id;
                        return (
                          <button
                            key={part.id}
                            id={`filter-${part.id}`}
                            className={`filter-pill ${on ? `active active-${part.accentKey}` : ""}`}
                            onClick={() => handleSelectPart(part.id)}
                          >
                            <span className="pill-dot" style={{ background: on ? 'currentColor' : `var(--accent-${part.accentKey})` }} aria-hidden="true"></span>
                            {part.shortTitle}
                          </button>
                        );
                      })}
                    </nav>
                  )}
                </div>
              </div>

              {/* ─── CONTENT ─── */}
              <main className="content-area">
                <AnimatePresence mode="popLayout">
                  {isEmptyResult ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="empty-state glass glass-glow"
                    >
                      <div className="glass-bg" aria-hidden="true"></div>
                      <div className="empty-state-icon"><IconSearch size={48} /></div>
                      <h3>No topics found</h3>
                      <p>Try adjusting your search or filters.</p>
                    </motion.div>
                  ) : viewMode === 'subjects' ? (
                    filteredData.map(subject => {
                      const meta = getSubjectMeta(subject.subject);
                      const SubjectIcon = meta.icon;
                      return (
                        <motion.section
                          key={subject.subject}
                          layout
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="subject-section"
                        >
                          <div className="subject-header">
                            <div className={`subject-icon-wrap ${meta.key}`}>
                              <SubjectIcon size={22} />
                            </div>
                            <h2 className="subject-title">{subject.subject}</h2>
                          </div>

                          <div className="cards-grid">
                            <AnimatePresence>
                              {subject.sections.map((section, secIdx) => {
                                const realSubjectIdx = data.findIndex(d => d.subject === subject.subject);
                                const realSectionIdx = realSubjectIdx > -1 ? data[realSubjectIdx].sections.findIndex(s => s.instructor === section.instructor) : -1;
                                const animProps = ANIM_FULL_SEC;

                                return (
                                  <motion.div
                                    key={section.instructor}
                                    layout
                                    {...animProps}
                                    exit={ANIM_EXIT}
                                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: Math.min(secIdx, 5) * 0.05 }}
                                    className="instructor-card glass glass-glow"
                                  >
                                  <div className="glass-bg" aria-hidden="true"></div>
                                  <div className="card-header">
                                    <h3 className="card-instructor">{section.instructor}</h3>
                                    <span className="card-count">{section.topics.length}</span>
                                  </div>

                                  <div className="topic-list">
                                    <AnimatePresence>
                                      {section.topics.map(topic => {
                                        const hasG = isValidHttpUrl(topic.gdoc);
                                        const hasN = isValidHttpUrl(topic.nlm);
                                        const hasS = isValidHttpUrl(topic.slide);
                                        const dot = hasG && hasN ? 'full' : (hasG || hasN || hasS ? 'partial' : 'none');

                                        return (
                                          <motion.div
                                            key={topic.id}
                                            layout
                                            {...ANIM_TOPIC}
                                            className="topic-item"
                                          >
                                            <div className="topic-title">
                                              <span className={`status-dot ${dot}`} title={hasG && hasN ? 'All resources' : hasG || hasN || hasS ? 'Partial' : 'No resources'} aria-hidden="true"></span>
                                              <span>{topic.title}</span>
                                            </div>
                                            {renderResourceButtons(topic, realSubjectIdx, realSectionIdx)}
                                          </motion.div>
                                        );
                                      })}
                                    </AnimatePresence>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </AnimatePresence>
                          </div>
                        </motion.section>
                      );
                    })
                  ) : (
                    filteredParts.map(part => {
                      const PartIcon = PART_ICON_MAP[part.iconKey] || IconBookOpen;
                      return (
                        <motion.section
                          key={part.id}
                          layout
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="subject-section"
                        >
                          <div className="subject-header">
                            <div className={`subject-icon-wrap ${part.accentKey}`}>
                              <PartIcon size={22} />
                            </div>
                            <h2 className="subject-title">{part.title}</h2>
                          </div>

                          <div className="cards-grid">
                            <AnimatePresence>
                              {part.blocks.map((block, blockIdx) => (
                                <motion.div
                                  key={block.id}
                                  layout
                                  {...ANIM_FULL_SEC}
                                  exit={ANIM_EXIT}
                                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: Math.min(blockIdx, 5) * 0.04 }}
                                  className="instructor-card glass glass-glow"
                                >
                                  <div className="glass-bg" aria-hidden="true"></div>
                                  <div className="card-header">
                                    <div className="card-header-main">
                                      {block.number != null && (
                                        <span className="block-badge">Block {block.number}</span>
                                      )}
                                      <h3 className="card-instructor">{block.title}</h3>
                                    </div>
                                    <span className="card-count">{block.items.length}</span>
                                  </div>

                                  <div className="topic-list">
                                    <AnimatePresence>
                                      {block.items.map(item => {
                                        const { topic, subjectKey, subjectShort, instructor, subjectIdx, sectionIdx } = item;
                                        const hasG = isValidHttpUrl(topic.gdoc);
                                        const hasN = isValidHttpUrl(topic.nlm);
                                        const hasS = isValidHttpUrl(topic.slide);
                                        const dot = hasG && hasN ? 'full' : (hasG || hasN || hasS ? 'partial' : 'none');

                                        return (
                                          <motion.div
                                            key={topic.id}
                                            layout
                                            {...ANIM_TOPIC}
                                            className="topic-item"
                                          >
                                            <div className="topic-title">
                                              <span className={`status-dot ${dot}`} title={hasG && hasN ? 'All resources' : hasG || hasN || hasS ? 'Partial' : 'No resources'} aria-hidden="true"></span>
                                              <span>{topic.title}</span>
                                            </div>
                                            <div className="topic-meta">
                                              <span className={`subject-tag ${subjectKey}`}>{subjectShort}</span>
                                              <span className="topic-instructor">{instructor}</span>
                                            </div>
                                            {renderResourceButtons(topic, subjectIdx, sectionIdx)}
                                          </motion.div>
                                        );
                                      })}
                                    </AnimatePresence>
                                  </div>
                                </motion.div>
                              ))}
                            </AnimatePresence>
                          </div>
                        </motion.section>
                      );
                    })
                  )}
                </AnimatePresence>
              </main>

              {/* ─── LINK MODAL ─── */}
              <AnimatePresence>
                {linkModal.isOpen && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={e => e.target === e.currentTarget && closeLinkModal()}>
                    <motion.div
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="link-modal-title"
                      initial={{ scale: 0.94, y: 12 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.94, y: 12 }}
                      transition={{ type: "spring", damping: 28, stiffness: 380 }}
                      className="modal-panel"
                    >
                      <div className="glass-bg" aria-hidden="true"></div>
                      <form className="modal-body" onSubmit={e => { e.preventDefault(); handleSaveLink(); }} noValidate>
                        <h3 id="link-modal-title" className="link-modal-title">Add {linkModal.type === 'gdoc' ? 'Google Docs' : 'NotebookLM'} Link</h3>
                        <p className="link-modal-desc">Paste the document URL below to link it to this topic (saved locally in this browser).</p>
                        <input
                          autoFocus
                          type="url"
                          value={newUrlInput}
                          onChange={e => { setNewUrlInput(e.target.value); if (linkError) setLinkError(''); }}
                          className="link-input"
                          style={linkError ? { marginBottom: '8px' } : undefined}
                          placeholder="https://…"
                          id="link-url-input"
                        />
                        {linkError && <p className="form-error" style={{ marginBottom: '14px' }} role="alert">{linkError}</p>}
                        <div className="modal-actions">
                          <button type="button" className="btn btn-ghost" onClick={closeLinkModal}>Cancel</button>
                          <button type="submit" className="btn btn-primary">Save Link</button>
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
                      initial={{ scale: 0.94, y: 12 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.94, y: 12 }}
                      transition={{ type: "spring", damping: 28, stiffness: 380 }}
                      className="modal-panel wide"
                    >
                      <div className="glass-bg" aria-hidden="true"></div>
                      <div className="modal-header">
                        <h2 id="changelog-modal-title" className="modal-title"><IconHistory size={18} style={{ color: 'var(--accent-active)' }} /> Latest Updates</h2>
                        <button type="button" className="modal-close" onClick={() => setIsChangelogOpen(false)} aria-label="Close"><IconX size={15} /></button>
                      </div>
                      <div className="modal-body">
                        {isLoadingCommits && <div className="loader-container"><div className="loader"></div><p className="loader-text">Fetching updates from GitHub…</p></div>}
                        {commitError && <p className="error-text">{commitError}</p>}
                        {!isLoadingCommits && !commitError && apiCommits.length === 0 && <p className="muted-text">No recent updates found.</p>}
                        {!isLoadingCommits && !commitError && apiCommits.length > 0 && (
                          <div className="timeline">
                            {apiCommits.map(log => (
                              <div key={log.sha} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '4px' }}>
                                  <span className="timeline-date">{log.date}</span>
                                  <a href={log.url} target="_blank" rel="noopener noreferrer" className="timeline-link">view commit</a>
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

              {/* ─── TOAST ─── */}
              <div className={`toast ${toast.visible ? 'visible' : 'hidden'}`} role="status" aria-live="polite">
                <div className="glass-bg" aria-hidden="true"></div>
                <IconCheck size={14} className="toast-icon" />
                {toast.message}
              </div>

              {/* ─── FOOTER ─── */}
              <footer className="footer">
                <p className="footer-text">
                  Built for medical students · <a href="https://github.com/veeohdi/lectures" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
                </p>
              </footer>
            </div>
          );
        }

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);
