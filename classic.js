function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback
} = React;
const MOTION_PROPS = new Set(['initial', 'animate', 'exit', 'whileInView', 'viewport', 'transition', 'layout', 'layoutId', 'variants', 'whileHover', 'whileTap']);
const motionFallback = new Proxy({}, {
  get: (_, tag) => React.forwardRef((props, ref) => {
    const cleanProps = {
      ref
    };
    for (const k in props) {
      if (!MOTION_PROPS.has(k)) cleanProps[k] = props[k];
    }
    return React.createElement(tag, cleanProps);
  })
});
const {
  motion,
  AnimatePresence
} = window.Motion || {
  motion: motionFallback,
  AnimatePresence: ({
    children
  }) => children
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
        if (!customG && !customN && !customS) return {
          ...topic
        };
        return {
          ...topic,
          ...(isValidHttpUrl(customG) ? {
            gdoc: customG
          } : {}),
          ...(isValidHttpUrl(customN) ? {
            nlm: customN
          } : {}),
          ...(isValidHttpUrl(customS) ? {
            slide: customS
          } : {})
        };
      })
    }))
  }));
}

/* ─── SVG ICONS ─── */
const Icon = ({
  children,
  size = 24,
  className = "",
  style
}) => /*#__PURE__*/React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className,
  style: style
}, children);
const IconSearch = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
  cx: "11",
  cy: "11",
  r: "8"
}), /*#__PURE__*/React.createElement("line", {
  x1: "21",
  y1: "21",
  x2: "16.65",
  y2: "16.65"
}));
const IconFileText = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "14 2 14 8 20 8"
}), /*#__PURE__*/React.createElement("line", {
  x1: "16",
  y1: "13",
  x2: "8",
  y2: "13"
}), /*#__PURE__*/React.createElement("line", {
  x1: "16",
  y1: "17",
  x2: "8",
  y2: "17"
}), /*#__PURE__*/React.createElement("line", {
  x1: "10",
  y1: "9",
  x2: "8",
  y2: "9"
}));
const IconBookOpen = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
}));
const IconPlus = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "5",
  x2: "12",
  y2: "19"
}), /*#__PURE__*/React.createElement("line", {
  x1: "5",
  y1: "12",
  x2: "19",
  y2: "12"
}));
const IconExternalLink = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "15 3 21 3 21 9"
}), /*#__PURE__*/React.createElement("line", {
  x1: "10",
  y1: "14",
  x2: "21",
  y2: "3"
}));
const IconX = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("line", {
  x1: "18",
  y1: "6",
  x2: "6",
  y2: "18"
}), /*#__PURE__*/React.createElement("line", {
  x1: "6",
  y1: "6",
  x2: "18",
  y2: "18"
}));
const IconCopy = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
  x: "9",
  y: "9",
  width: "13",
  height: "13",
  rx: "2",
  ry: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
}));
const IconCheck = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
  points: "20 6 9 17 4 12"
}));
const IconHistory = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
}), /*#__PURE__*/React.createElement("path", {
  d: "M3 3v5h5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M12 7v5l4 2"
}));
const IconMessageCircle = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z"
}));

// Sun icon for light mode
const IconSun = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "4"
}), /*#__PURE__*/React.createElement("path", {
  d: "M12 2v2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M12 20v2"
}), /*#__PURE__*/React.createElement("path", {
  d: "m4.93 4.93 1.41 1.41"
}), /*#__PURE__*/React.createElement("path", {
  d: "m17.66 17.66 1.41 1.41"
}), /*#__PURE__*/React.createElement("path", {
  d: "M2 12h2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M20 12h2"
}), /*#__PURE__*/React.createElement("path", {
  d: "m6.34 17.66-1.41 1.41"
}), /*#__PURE__*/React.createElement("path", {
  d: "m19.07 4.93-1.41 1.41"
}));

// Moon icon for dark mode
const IconMoon = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
}));

// Subject icons
const IconMicroscope = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M6 18h8"
}), /*#__PURE__*/React.createElement("path", {
  d: "M3 22h18"
}), /*#__PURE__*/React.createElement("path", {
  d: "M14 22a7 7 0 1 0 0-14h-1"
}), /*#__PURE__*/React.createElement("path", {
  d: "M9 14h2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"
}));
const IconBeaker = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M4.5 3h15"
}), /*#__PURE__*/React.createElement("path", {
  d: "M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"
}), /*#__PURE__*/React.createElement("path", {
  d: "M6 14h12"
}));
const IconDroplet = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"
}));
const IconShieldAlert = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
}), /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "8",
  x2: "12",
  y2: "12"
}), /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "16",
  x2: "12.01",
  y2: "16"
}));
const IconPill = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
  d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "m8.5 8.5 7 7"
}));
const IconLayers = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polygon", {
  points: "12 2 2 7 12 12 22 7 12 2"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "2 17 12 22 22 17"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "2 12 12 17 22 12"
}));
const IconActivity = p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
  points: "22 12 18 12 15 21 9 3 6 12 2 12"
}));

/* ─── SUBJECT METADATA ─── */
const SUBJECT_META = {
  "Anatomical Pathology": {
    key: "pathology",
    short: "AP",
    icon: IconMicroscope
  },
  "Chemical Pathology": {
    key: "chemistry",
    short: "CP",
    icon: IconBeaker
  },
  "Haematology": {
    key: "haematology",
    short: "Haem",
    icon: IconDroplet
  },
  "Medical Microbiology": {
    key: "microbiology",
    short: "Micro",
    icon: IconShieldAlert
  },
  "Pharmacology": {
    key: "pharmacology",
    short: "Pharm",
    icon: IconPill
  }
};
const PART_ICON_MAP = {
  layers: IconLayers,
  droplet: IconDroplet,
  activity: IconActivity,
  shield: IconShieldAlert,
  book: IconBookOpen
};
const getSubjectMeta = name => SUBJECT_META[name] || {
  key: "pathology",
  short: name,
  icon: IconBookOpen
};
const ANIM_FULL_SEC = {
  initial: {
    opacity: 0,
    y: 50,
    scale: 0.95
  },
  whileInView: {
    opacity: 1,
    y: 0,
    scale: 1
  },
  viewport: {
    once: true,
    margin: "0px 0px -40px 0px"
  }
};
const ANIM_TOPIC = {
  initial: {
    opacity: 0,
    x: -6
  },
  animate: {
    opacity: 1,
    x: 0
  },
  exit: {
    opacity: 0
  }
};
const ANIM_EXIT = {
  opacity: 0,
  scale: 0.96
};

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
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#08080f' : '#d8dce6');
  }, [theme]);
  return {
    theme,
    toggle
  };
}

/* ─── EASTER EGG HOOK ─── */
function useEasterEggs() {
  const [easterEggFound, setEasterEggFound] = useState(false);
  useEffect(() => {
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let idx = 0;
    const handler = e => {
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
  return {
    easterEggFound,
    setEasterEggFound,
    handleLogoClick
  };
}

/* ─── EASTER EGG MODAL ─── */
function EasterEggModal({
  onClose
}) {
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const closeTimer = useRef(null);
  useEffect(() => {
    return () => clearTimeout(closeTimer.current);
  }, []);
  const handleSubmit = async e => {
    e.preventDefault();
    if (isSubmitting || isSent) return;
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch("https://formspree.io/f/xqeogvan", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          Name: name.trim() || 'Anonymous',
          message: "I found the MedVault Easter Egg!"
        })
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
  return /*#__PURE__*/React.createElement(motion.div, {
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1
    },
    exit: {
      opacity: 0
    },
    className: "modal-overlay",
    onClick: e => e.target === e.currentTarget && onClose()
  }, /*#__PURE__*/React.createElement(motion.div, {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "easter-egg-title",
    initial: {
      scale: 0.94,
      y: 12
    },
    animate: {
      scale: 1,
      y: 0
    },
    exit: {
      scale: 0.94,
      y: 12
    },
    transition: {
      type: "spring",
      damping: 28,
      stiffness: 380
    },
    className: "modal-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-bg",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "modal-header"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "easter-egg-title",
    className: "modal-title"
  }, "\uD83C\uDF89 You found a secret!"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose,
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "modal-body",
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      marginBottom: '16px',
      lineHeight: 1.5
    }
  }, "You've uncovered one of the hidden Easter Eggs! If you'd like to let the creator know you found it, enter your name below."), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    className: "link-input",
    style: {
      marginBottom: 0
    },
    placeholder: "Your name (optional)",
    value: name,
    onChange: e => {
      setName(e.target.value);
      if (errorMsg) setErrorMsg('');
    },
    disabled: isSubmitting || isSent
  }), errorMsg && /*#__PURE__*/React.createElement("p", {
    className: "form-error",
    role: "alert"
  }, errorMsg), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn btn-primary",
    disabled: isSubmitting || isSent
  }, isSent ? 'Sent! 🎉' : isSubmitting ? 'Sending...' : 'Let them know!')))));
}

/* ─── REQUEST UPDATE MODAL ─── */
function RequestUpdateModal({
  onClose,
  showToast
}) {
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
  const reqTypes = [{
    value: 'new_topic',
    label: '📚 Request a new topic'
  }, {
    value: 'update_existing',
    label: '🔄 Update an existing topic'
  }, {
    value: 'add_notebook',
    label: '📓 Add NotebookLM link'
  }, {
    value: 'report_issue',
    label: '🐛 Report an issue'
  }, {
    value: 'other',
    label: '💬 Other feedback'
  }];
  const handleSubmit = async e => {
    e.preventDefault();
    if (!message.trim() || isSubmitting || isSent) return;
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch("https://formspree.io/f/xqeogvan", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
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
  return /*#__PURE__*/React.createElement(motion.div, {
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1
    },
    exit: {
      opacity: 0
    },
    className: "modal-overlay",
    onClick: e => e.target === e.currentTarget && onClose()
  }, /*#__PURE__*/React.createElement(motion.div, {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "request-modal-title",
    initial: {
      scale: 0.94,
      y: 12
    },
    animate: {
      scale: 1,
      y: 0
    },
    exit: {
      scale: 0.94,
      y: 12
    },
    transition: {
      type: "spring",
      damping: 28,
      stiffness: 380
    },
    className: "modal-panel wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-bg",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "modal-header"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "request-modal-title",
    className: "modal-title"
  }, /*#__PURE__*/React.createElement(IconMessageCircle, {
    size: 18,
    style: {
      color: 'var(--accent-active)'
    }
  }), " Request an Update"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose,
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "modal-body"
  }, isSent ? /*#__PURE__*/React.createElement("div", {
    className: "request-success"
  }, /*#__PURE__*/React.createElement("div", {
    className: "request-success-icon"
  }, "\u2705"), /*#__PURE__*/React.createElement("h3", {
    className: "request-success-title"
  }, "Request Received!"), /*#__PURE__*/React.createElement("p", {
    className: "request-success-text"
  }, "We'll review your request and work on it soon.")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit,
    className: "request-form"
  }, /*#__PURE__*/React.createElement("p", {
    className: "request-form-desc"
  }, "Missing a lecture or topic? Let us know what you'd like added or updated."), /*#__PURE__*/React.createElement("div", {
    className: "request-field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "request-label",
    htmlFor: "req-name"
  }, "Your name ", /*#__PURE__*/React.createElement("span", {
    className: "request-optional"
  }, "(optional)")), /*#__PURE__*/React.createElement("input", {
    id: "req-name",
    type: "text",
    className: "link-input",
    placeholder: "e.g. John",
    value: name,
    onChange: e => setName(e.target.value),
    disabled: isSubmitting,
    style: {
      marginBottom: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "request-field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "request-label"
  }, "What would you like?"), /*#__PURE__*/React.createElement("div", {
    className: "request-type-grid"
  }, reqTypes.map(rt => /*#__PURE__*/React.createElement("button", {
    key: rt.value,
    type: "button",
    className: `request-type-btn ${reqType === rt.value ? 'active' : ''}`,
    onClick: () => setReqType(rt.value),
    disabled: isSubmitting
  }, rt.label)))), /*#__PURE__*/React.createElement("div", {
    className: "request-field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "request-label",
    htmlFor: "req-message"
  }, "Details"), /*#__PURE__*/React.createElement("textarea", {
    id: "req-message",
    className: "request-textarea",
    placeholder: reqType === 'new_topic' ? 'e.g. "Antifungal drugs" under Pharmacology, Prof. Adu' : reqType === 'update_existing' ? 'e.g. The Haematology lecture on Anaemias needs the Google Docs link' : reqType === 'report_issue' ? 'Describe the issue you encountered...' : 'Tell us more...',
    value: message,
    onChange: e => {
      setMessage(e.target.value);
      if (errorMsg) setErrorMsg('');
    },
    disabled: isSubmitting,
    rows: 3
  })), errorMsg && /*#__PURE__*/React.createElement("p", {
    className: "form-error",
    role: "alert"
  }, errorMsg), /*#__PURE__*/React.createElement("div", {
    className: "modal-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-ghost",
    onClick: onClose,
    disabled: isSubmitting
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn btn-primary",
    disabled: isSubmitting || !message.trim()
  }, isSubmitting ? 'Sending...' : 'Submit Request'))))));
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
  const [toast, setToast] = useState({
    visible: false,
    message: ''
  });
  const [linkModal, setLinkModal] = useState({
    isOpen: false
  });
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
  const {
    theme,
    toggle: toggleTheme
  } = useTheme();
  const {
    easterEggFound,
    setEasterEggFound,
    handleLogoClick
  } = useEasterEggs();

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
    setLinkModal({
      isOpen: false
    });
    setNewUrlInput("");
    setLinkError("");
  }, []);

  // Cmd/Ctrl+K and Escape
  useEffect(() => {
    const handler = e => {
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
    fetch('https://api.github.com/repos/veeohdi/lectures/commits?per_page=100', {
      signal: controller.signal
    }).then(r => {
      if (r.status === 403) throw new Error('rate_limit');
      if (!r.ok) throw new Error('fetch_failed');
      return r.json();
    }).then(commits => {
      const tag = "[UPDATE]";
      const fmt = commits.filter(c => c.commit.message.toUpperCase().includes(tag)).slice(0, 5).map(c => ({
        sha: c.sha,
        date: new Date(c.commit.author.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }),
        changes: c.commit.message.replace(/\[UPDATE\]/gi, '').split('\n').filter(l => l.trim()),
        url: c.html_url
      }));
      commitsLoadedRef.current = true;
      setApiCommits(fmt);
      setIsLoadingCommits(false);
    }).catch(err => {
      if (err && err.name === 'AbortError') return;
      setCommitError(err && err.message === 'rate_limit' ? "GitHub API rate limit reached. Please try again later." : "Could not connect to GitHub.");
      setIsLoadingCommits(false);
    });
    return () => controller.abort();
  }, [isChangelogOpen]);
  useEffect(() => {
    const el = navSentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => setIsNavStuck(!entry.isIntersecting), {
      threshold: 0
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const scrollToNavTop = useCallback(() => {
    if (!isNavStuck || !navSentinelRef.current) return;
    const top = Math.max(0, navSentinelRef.current.getBoundingClientRect().top + window.scrollY - 8);
    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  }, [isNavStuck]);
  const handleViewModeChange = useCallback(next => {
    setViewMode(next);
    safeSetStorage('medvault-view-mode', next);
    scrollToNavTop();
  }, [scrollToNavTop]);
  const handleSelectSubject = useCallback(subj => {
    setActiveSubject(subj);
    scrollToNavTop();
  }, [scrollToNavTop]);
  const handleSelectPart = useCallback(partId => {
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
            sectionIdx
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
        return {
          ...block,
          items
        };
      }).filter(block => block.items.length > 0)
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
          items: unassignedItems
        }]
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
        if (part) root.dataset.subject = part.accentKey;else delete root.dataset.subject;
      }
    } else if (activeSubject === "All") {
      delete root.dataset.subject;
    } else {
      const meta = getSubjectMeta(activeSubject);
      root.dataset.subject = meta.key;
    }
    return () => {
      delete document.documentElement.dataset.subject;
    };
  }, [viewMode, activeSubject, activePart, hydratedParts]);
  const toastTimeout = useRef(null);
  const copiedTimeout = useRef(null);
  useEffect(() => {
    return () => {
      clearTimeout(toastTimeout.current);
      clearTimeout(copiedTimeout.current);
    };
  }, []);
  const showToast = useCallback(msg => {
    setToast({
      visible: true,
      message: msg
    });
    clearTimeout(toastTimeout.current);
    toastTimeout.current = setTimeout(() => setToast({
      visible: false,
      message: ''
    }), 3000);
  }, []);
  const handleSaveLink = useCallback(() => {
    const trimmed = newUrlInput.trim();
    if (!isValidHttpUrl(trimmed)) {
      setLinkError('Please enter a valid http:// or https:// URL.');
      return;
    }
    const {
      subjectIdx,
      sectionIdx,
      topicId,
      type
    } = linkModal;
    setData(prev => prev.map((subj, sIdx) => {
      if (sIdx !== subjectIdx) return subj;
      return {
        ...subj,
        sections: subj.sections.map((sec, secI) => {
          if (secI !== sectionIdx) return sec;
          return {
            ...sec,
            topics: sec.topics.map(t => t.id === topicId ? {
              ...t,
              [type]: trimmed
            } : t)
          };
        })
      };
    }));
    try {
      const existing = JSON.parse(safeGetStorage(CUSTOM_LINKS_STORAGE_KEY) || '{}');
      const nextSaved = existing && typeof existing === 'object' ? {
        ...existing
      } : {};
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
        view_mode: viewMode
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
        event_callback: finish
      });
      setTimeout(finish, 180);
    } else {
      finish();
    }
  }, []);
  const {
    filteredData,
    totalTopics
  } = useMemo(() => {
    const query = (debouncedSearch || '').trim();
    let total = 0;
    const filtered = data.filter(s => activeSubject === "All" || s.subject === activeSubject).map(s => {
      const mappedSections = s.sections.map(sec => {
        const filteredTopics = sec.topics.filter(t => fuzzyMatch(t.title, query));
        total += filteredTopics.length;
        return {
          ...sec,
          topics: filteredTopics
        };
      }).filter(sec => sec.topics.length > 0);
      return {
        ...s,
        sections: mappedSections
      };
    }).filter(s => s.sections.length > 0);
    return {
      filteredData: filtered,
      totalTopics: total
    };
  }, [data, debouncedSearch, activeSubject]);
  const {
    filteredParts,
    totalSystemTopics,
    totalSystemBlocks
  } = useMemo(() => {
    const query = (debouncedSearch || '').trim();
    let topicTotal = 0;
    let blockTotal = 0;
    const parts = hydratedParts.filter(part => activePart === "All" || part.id === activePart).map(part => {
      const filteredBlocks = part.blocks.map(block => {
        const blockLabel = block.number != null ? `Block ${block.number} ${block.title}` : block.title;
        const blockMatches = query ? fuzzyMatch(blockLabel, query) : false;
        const filteredItems = !query || blockMatches ? block.items : block.items.filter(item => fuzzyMatch(item.topic.title, query) || fuzzyMatch(item.subject, query) || fuzzyMatch(item.instructor, query));
        if (filteredItems.length > 0) {
          blockTotal += 1;
          topicTotal += filteredItems.length;
        }
        return {
          ...block,
          items: filteredItems
        };
      }).filter(block => block.items.length > 0);
      return {
        ...part,
        blocks: filteredBlocks
      };
    }).filter(part => part.blocks.length > 0);
    return {
      filteredParts: parts,
      totalSystemTopics: topicTotal,
      totalSystemBlocks: blockTotal
    };
  }, [hydratedParts, debouncedSearch, activePart]);
  const renderResourceButtons = (topic, realSubjectIdx, realSectionIdx) => {
    const hasG = isValidHttpUrl(topic.gdoc);
    const hasN = isValidHttpUrl(topic.nlm);
    const hasS = isValidHttpUrl(topic.slide);
    return /*#__PURE__*/React.createElement("div", {
      className: "resource-buttons"
    }, hasG ? /*#__PURE__*/React.createElement("div", {
      className: "resource-btn-group"
    }, /*#__PURE__*/React.createElement("a", {
      href: topic.gdoc,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "resource-link gdoc",
      onClick: () => handleResourceClick('gdoc', topic.title, topic.id)
    }, /*#__PURE__*/React.createElement(IconFileText, {
      size: 13
    }), " Docs ", /*#__PURE__*/React.createElement(IconExternalLink, {
      size: 10
    })), /*#__PURE__*/React.createElement("button", {
      className: "copy-btn gdoc",
      onClick: () => handleCopy(topic.gdoc, `${topic.id}-g`),
      "aria-label": "Copy link"
    }, copiedId === `${topic.id}-g` ? /*#__PURE__*/React.createElement(IconCheck, {
      size: 13
    }) : /*#__PURE__*/React.createElement(IconCopy, {
      size: 13
    }))) : /*#__PURE__*/React.createElement("button", {
      className: "add-link-btn gdoc",
      onClick: () => {
        setNewUrlInput("");
        setLinkError("");
        setLinkModal({
          isOpen: true,
          topicId: topic.id,
          type: 'gdoc',
          subjectIdx: realSubjectIdx,
          sectionIdx: realSectionIdx
        });
      }
    }, /*#__PURE__*/React.createElement(IconPlus, {
      size: 13
    }), " Add Docs"), hasS && /*#__PURE__*/React.createElement("div", {
      className: "resource-btn-group"
    }, /*#__PURE__*/React.createElement("a", {
      href: topic.slide,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "resource-link slide",
      onClick: () => handleResourceClick('slide', topic.title, topic.id)
    }, /*#__PURE__*/React.createElement(IconFileText, {
      size: 13
    }), " Slides ", /*#__PURE__*/React.createElement(IconExternalLink, {
      size: 10
    })), /*#__PURE__*/React.createElement("button", {
      className: "copy-btn slide",
      onClick: () => handleCopy(topic.slide, `${topic.id}-s`),
      "aria-label": "Copy slides link"
    }, copiedId === `${topic.id}-s` ? /*#__PURE__*/React.createElement(IconCheck, {
      size: 13
    }) : /*#__PURE__*/React.createElement(IconCopy, {
      size: 13
    }))), hasN ? /*#__PURE__*/React.createElement("div", {
      className: "resource-btn-group"
    }, /*#__PURE__*/React.createElement("a", {
      href: topic.nlm,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "resource-link nlm",
      onClick: () => handleResourceClick('notebook_lm', topic.title, topic.id)
    }, /*#__PURE__*/React.createElement(IconBookOpen, {
      size: 13
    }), " NotebookLM ", /*#__PURE__*/React.createElement(IconExternalLink, {
      size: 10
    })), /*#__PURE__*/React.createElement("button", {
      className: "copy-btn nlm",
      onClick: () => handleCopy(topic.nlm, `${topic.id}-n`),
      "aria-label": "Copy link"
    }, copiedId === `${topic.id}-n` ? /*#__PURE__*/React.createElement(IconCheck, {
      size: 13
    }) : /*#__PURE__*/React.createElement(IconCopy, {
      size: 13
    }))) : topic.nlm !== undefined && /*#__PURE__*/React.createElement("button", {
      className: "add-link-btn nlm",
      onClick: () => {
        setNewUrlInput("");
        setLinkError("");
        setLinkModal({
          isOpen: true,
          topicId: topic.id,
          type: 'nlm',
          subjectIdx: realSubjectIdx,
          sectionIdx: realSectionIdx
        });
      }
    }, /*#__PURE__*/React.createElement(IconPlus, {
      size: 13
    }), " Add Notebook"));
  };
  const isEmptyResult = viewMode === 'systems' ? filteredParts.length === 0 : filteredData.length === 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "app-container"
  }, /*#__PURE__*/React.createElement("header", {
    className: "header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "header-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "brand"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "brand-title",
    onClick: handleLogoClick,
    style: {
      cursor: 'pointer',
      userSelect: 'none'
    }
  }, "MedVault"), /*#__PURE__*/React.createElement("div", {
    className: "brand-subtitle"
  }, /*#__PURE__*/React.createElement("span", {
    className: "brand-tagline"
  }, "Pathology, Pharmacology, Haematology & Microbiology"), /*#__PURE__*/React.createElement("span", {
    className: "stat-badge"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat-dot",
    "aria-hidden": "true"
  }), viewMode === 'systems' ? `${totalSystemBlocks} Blocks · ${totalSystemTopics} Topics` : `${totalTopics} Topics`)), /*#__PURE__*/React.createElement("div", {
    className: "header-actions"
  }, /*#__PURE__*/React.createElement("button", {
    id: "switch-new-ui-btn",
    type: "button",
    className: "icon-btn",
    onClick: handleSwitchToNew
  }, "New Design"), /*#__PURE__*/React.createElement("button", {
    id: "request-update-btn",
    className: "icon-btn request-btn",
    onClick: () => setIsRequestOpen(true)
  }, /*#__PURE__*/React.createElement(IconMessageCircle, {
    size: 14
  }), " Request Update"), /*#__PURE__*/React.createElement("button", {
    id: "changelog-btn",
    className: "icon-btn",
    onClick: () => setIsChangelogOpen(true)
  }, /*#__PURE__*/React.createElement(IconHistory, {
    size: 14
  }), " Changelog"), /*#__PURE__*/React.createElement("button", {
    id: "theme-toggle",
    className: "icon-btn theme-toggle",
    onClick: toggleTheme,
    title: `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`,
    "aria-label": `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`
  }, theme === 'light' ? /*#__PURE__*/React.createElement(IconMoon, {
    size: 17
  }) : /*#__PURE__*/React.createElement(IconSun, {
    size: 17
  })))), /*#__PURE__*/React.createElement("div", {
    className: "search-area"
  }, /*#__PURE__*/React.createElement("div", {
    className: "search-container"
  }, /*#__PURE__*/React.createElement(IconSearch, {
    size: 16,
    className: "search-icon"
  }), /*#__PURE__*/React.createElement("input", {
    id: "search-input",
    ref: searchRef,
    type: "text",
    placeholder: viewMode === 'systems' ? "Search lectures or blocks…" : "Search lectures…",
    className: "search-input",
    value: searchTerm,
    onChange: e => setSearchTerm(e.target.value),
    autoComplete: "off"
  }), /*#__PURE__*/React.createElement("span", {
    className: "search-shortcut",
    "aria-hidden": "true"
  }, "\u2318K"))))), /*#__PURE__*/React.createElement("div", {
    ref: navSentinelRef,
    className: "sticky-sentinel",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: `sticky-nav ${isNavStuck ? 'is-stuck' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "sticky-nav-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "view-toggle",
    role: "tablist",
    "aria-label": "View mode"
  }, /*#__PURE__*/React.createElement("button", {
    id: "view-subjects",
    type: "button",
    role: "tab",
    "aria-selected": viewMode === 'subjects',
    className: `view-toggle-btn ${viewMode === 'subjects' ? 'active' : ''}`,
    onClick: () => handleViewModeChange('subjects')
  }, viewMode === 'subjects' && /*#__PURE__*/React.createElement(motion.span, {
    layoutId: "view-toggle-indicator",
    className: "view-toggle-indicator",
    transition: {
      type: "spring",
      stiffness: 450,
      damping: 34
    }
  }), /*#__PURE__*/React.createElement(IconBookOpen, {
    size: 14
  }), "By Subject"), /*#__PURE__*/React.createElement("button", {
    id: "view-systems",
    type: "button",
    role: "tab",
    "aria-selected": viewMode === 'systems',
    className: `view-toggle-btn ${viewMode === 'systems' ? 'active' : ''}`,
    onClick: () => handleViewModeChange('systems')
  }, viewMode === 'systems' && /*#__PURE__*/React.createElement(motion.span, {
    layoutId: "view-toggle-indicator",
    className: "view-toggle-indicator",
    transition: {
      type: "spring",
      stiffness: 450,
      damping: 34
    }
  }), /*#__PURE__*/React.createElement(IconLayers, {
    size: 14
  }), "By System")), /*#__PURE__*/React.createElement("span", {
    className: "sticky-nav-divider",
    "aria-hidden": "true"
  }), viewMode === 'subjects' ? /*#__PURE__*/React.createElement("nav", {
    className: "filters",
    "aria-label": "Filter by subject"
  }, /*#__PURE__*/React.createElement("button", {
    id: "filter-all",
    className: `filter-pill ${activeSubject === "All" ? "active active-all" : ""}`,
    onClick: () => handleSelectSubject("All")
  }, "All Subjects"), data.map(subj => {
    const m = getSubjectMeta(subj.subject);
    const on = activeSubject === subj.subject;
    return /*#__PURE__*/React.createElement("button", {
      key: subj.subject,
      id: `filter-${m.key}`,
      className: `filter-pill ${on ? `active active-${m.key}` : ""}`,
      onClick: () => handleSelectSubject(subj.subject)
    }, /*#__PURE__*/React.createElement("span", {
      className: "pill-dot",
      style: {
        background: on ? 'currentColor' : `var(--accent-${m.key})`
      },
      "aria-hidden": "true"
    }), subj.subject);
  })) : /*#__PURE__*/React.createElement("nav", {
    className: "filters",
    "aria-label": "Filter by curriculum part"
  }, /*#__PURE__*/React.createElement("button", {
    id: "filter-parts-all",
    className: `filter-pill ${activePart === "All" ? "active active-all" : ""}`,
    onClick: () => handleSelectPart("All")
  }, "All Parts"), hydratedParts.map(part => {
    const on = activePart === part.id;
    return /*#__PURE__*/React.createElement("button", {
      key: part.id,
      id: `filter-${part.id}`,
      className: `filter-pill ${on ? `active active-${part.accentKey}` : ""}`,
      onClick: () => handleSelectPart(part.id)
    }, /*#__PURE__*/React.createElement("span", {
      className: "pill-dot",
      style: {
        background: on ? 'currentColor' : `var(--accent-${part.accentKey})`
      },
      "aria-hidden": "true"
    }), part.shortTitle);
  })))), /*#__PURE__*/React.createElement("main", {
    className: "content-area"
  }, /*#__PURE__*/React.createElement(AnimatePresence, {
    mode: "popLayout"
  }, isEmptyResult ? /*#__PURE__*/React.createElement(motion.div, {
    key: "empty",
    initial: {
      opacity: 0,
      scale: 0.96
    },
    animate: {
      opacity: 1,
      scale: 1
    },
    exit: {
      opacity: 0
    },
    className: "empty-state glass glass-glow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-bg",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "empty-state-icon"
  }, /*#__PURE__*/React.createElement(IconSearch, {
    size: 48
  })), /*#__PURE__*/React.createElement("h3", null, "No topics found"), /*#__PURE__*/React.createElement("p", null, "Try adjusting your search or filters.")) : viewMode === 'subjects' ? filteredData.map(subject => {
    const meta = getSubjectMeta(subject.subject);
    const SubjectIcon = meta.icon;
    return /*#__PURE__*/React.createElement(motion.section, {
      key: subject.subject,
      layout: true,
      initial: {
        opacity: 0,
        y: 30
      },
      whileInView: {
        opacity: 1,
        y: 0
      },
      viewport: {
        once: true,
        margin: "-50px"
      },
      exit: {
        opacity: 0,
        scale: 0.97
      },
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      },
      className: "subject-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "subject-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: `subject-icon-wrap ${meta.key}`
    }, /*#__PURE__*/React.createElement(SubjectIcon, {
      size: 22
    })), /*#__PURE__*/React.createElement("h2", {
      className: "subject-title"
    }, subject.subject)), /*#__PURE__*/React.createElement("div", {
      className: "cards-grid"
    }, /*#__PURE__*/React.createElement(AnimatePresence, null, subject.sections.map((section, secIdx) => {
      const realSubjectIdx = data.findIndex(d => d.subject === subject.subject);
      const realSectionIdx = realSubjectIdx > -1 ? data[realSubjectIdx].sections.findIndex(s => s.instructor === section.instructor) : -1;
      const animProps = ANIM_FULL_SEC;
      return /*#__PURE__*/React.createElement(motion.div, _extends({
        key: section.instructor,
        layout: true
      }, animProps, {
        exit: ANIM_EXIT,
        transition: {
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
          delay: Math.min(secIdx, 5) * 0.05
        },
        className: "instructor-card glass glass-glow"
      }), /*#__PURE__*/React.createElement("div", {
        className: "glass-bg",
        "aria-hidden": "true"
      }), /*#__PURE__*/React.createElement("div", {
        className: "card-header"
      }, /*#__PURE__*/React.createElement("h3", {
        className: "card-instructor"
      }, section.instructor), /*#__PURE__*/React.createElement("span", {
        className: "card-count"
      }, section.topics.length)), /*#__PURE__*/React.createElement("div", {
        className: "topic-list"
      }, /*#__PURE__*/React.createElement(AnimatePresence, null, section.topics.map(topic => {
        const hasG = isValidHttpUrl(topic.gdoc);
        const hasN = isValidHttpUrl(topic.nlm);
        const hasS = isValidHttpUrl(topic.slide);
        const dot = hasG && hasN ? 'full' : hasG || hasN || hasS ? 'partial' : 'none';
        return /*#__PURE__*/React.createElement(motion.div, _extends({
          key: topic.id,
          layout: true
        }, ANIM_TOPIC, {
          className: "topic-item"
        }), /*#__PURE__*/React.createElement("div", {
          className: "topic-title"
        }, /*#__PURE__*/React.createElement("span", {
          className: `status-dot ${dot}`,
          title: hasG && hasN ? 'All resources' : hasG || hasN || hasS ? 'Partial' : 'No resources',
          "aria-hidden": "true"
        }), /*#__PURE__*/React.createElement("span", null, topic.title)), renderResourceButtons(topic, realSubjectIdx, realSectionIdx));
      }))));
    }))));
  }) : filteredParts.map(part => {
    const PartIcon = PART_ICON_MAP[part.iconKey] || IconBookOpen;
    return /*#__PURE__*/React.createElement(motion.section, {
      key: part.id,
      layout: true,
      initial: {
        opacity: 0,
        y: 30
      },
      whileInView: {
        opacity: 1,
        y: 0
      },
      viewport: {
        once: true,
        margin: "-50px"
      },
      exit: {
        opacity: 0,
        scale: 0.97
      },
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      },
      className: "subject-section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "subject-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: `subject-icon-wrap ${part.accentKey}`
    }, /*#__PURE__*/React.createElement(PartIcon, {
      size: 22
    })), /*#__PURE__*/React.createElement("h2", {
      className: "subject-title"
    }, part.title)), /*#__PURE__*/React.createElement("div", {
      className: "cards-grid"
    }, /*#__PURE__*/React.createElement(AnimatePresence, null, part.blocks.map((block, blockIdx) => /*#__PURE__*/React.createElement(motion.div, _extends({
      key: block.id,
      layout: true
    }, ANIM_FULL_SEC, {
      exit: ANIM_EXIT,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(blockIdx, 5) * 0.04
      },
      className: "instructor-card glass glass-glow"
    }), /*#__PURE__*/React.createElement("div", {
      className: "glass-bg",
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("div", {
      className: "card-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "card-header-main"
    }, block.number != null && /*#__PURE__*/React.createElement("span", {
      className: "block-badge"
    }, "Block ", block.number), /*#__PURE__*/React.createElement("h3", {
      className: "card-instructor"
    }, block.title)), /*#__PURE__*/React.createElement("span", {
      className: "card-count"
    }, block.items.length)), /*#__PURE__*/React.createElement("div", {
      className: "topic-list"
    }, /*#__PURE__*/React.createElement(AnimatePresence, null, block.items.map(item => {
      const {
        topic,
        subjectKey,
        subjectShort,
        instructor,
        subjectIdx,
        sectionIdx
      } = item;
      const hasG = isValidHttpUrl(topic.gdoc);
      const hasN = isValidHttpUrl(topic.nlm);
      const hasS = isValidHttpUrl(topic.slide);
      const dot = hasG && hasN ? 'full' : hasG || hasN || hasS ? 'partial' : 'none';
      return /*#__PURE__*/React.createElement(motion.div, _extends({
        key: topic.id,
        layout: true
      }, ANIM_TOPIC, {
        className: "topic-item"
      }), /*#__PURE__*/React.createElement("div", {
        className: "topic-title"
      }, /*#__PURE__*/React.createElement("span", {
        className: `status-dot ${dot}`,
        title: hasG && hasN ? 'All resources' : hasG || hasN || hasS ? 'Partial' : 'No resources',
        "aria-hidden": "true"
      }), /*#__PURE__*/React.createElement("span", null, topic.title)), /*#__PURE__*/React.createElement("div", {
        className: "topic-meta"
      }, /*#__PURE__*/React.createElement("span", {
        className: `subject-tag ${subjectKey}`
      }, subjectShort), /*#__PURE__*/React.createElement("span", {
        className: "topic-instructor"
      }, instructor)), renderResourceButtons(topic, subjectIdx, sectionIdx));
    }))))))));
  }))), /*#__PURE__*/React.createElement(AnimatePresence, null, linkModal.isOpen && /*#__PURE__*/React.createElement(motion.div, {
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1
    },
    exit: {
      opacity: 0
    },
    className: "modal-overlay",
    onClick: e => e.target === e.currentTarget && closeLinkModal()
  }, /*#__PURE__*/React.createElement(motion.div, {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "link-modal-title",
    initial: {
      scale: 0.94,
      y: 12
    },
    animate: {
      scale: 1,
      y: 0
    },
    exit: {
      scale: 0.94,
      y: 12
    },
    transition: {
      type: "spring",
      damping: 28,
      stiffness: 380
    },
    className: "modal-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-bg",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("form", {
    className: "modal-body",
    onSubmit: e => {
      e.preventDefault();
      handleSaveLink();
    },
    noValidate: true
  }, /*#__PURE__*/React.createElement("h3", {
    id: "link-modal-title",
    className: "link-modal-title"
  }, "Add ", linkModal.type === 'gdoc' ? 'Google Docs' : 'NotebookLM', " Link"), /*#__PURE__*/React.createElement("p", {
    className: "link-modal-desc"
  }, "Paste the document URL below to link it to this topic (saved locally in this browser)."), /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    type: "url",
    value: newUrlInput,
    onChange: e => {
      setNewUrlInput(e.target.value);
      if (linkError) setLinkError('');
    },
    className: "link-input",
    style: linkError ? {
      marginBottom: '8px'
    } : undefined,
    placeholder: "https://\u2026",
    id: "link-url-input"
  }), linkError && /*#__PURE__*/React.createElement("p", {
    className: "form-error",
    style: {
      marginBottom: '14px'
    },
    role: "alert"
  }, linkError), /*#__PURE__*/React.createElement("div", {
    className: "modal-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-ghost",
    onClick: closeLinkModal
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn btn-primary"
  }, "Save Link")))))), /*#__PURE__*/React.createElement(AnimatePresence, null, isChangelogOpen && /*#__PURE__*/React.createElement(motion.div, {
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1
    },
    exit: {
      opacity: 0
    },
    className: "modal-overlay",
    onClick: e => e.target === e.currentTarget && setIsChangelogOpen(false)
  }, /*#__PURE__*/React.createElement(motion.div, {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "changelog-modal-title",
    initial: {
      scale: 0.94,
      y: 12
    },
    animate: {
      scale: 1,
      y: 0
    },
    exit: {
      scale: 0.94,
      y: 12
    },
    transition: {
      type: "spring",
      damping: 28,
      stiffness: 380
    },
    className: "modal-panel wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-bg",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "modal-header"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "changelog-modal-title",
    className: "modal-title"
  }, /*#__PURE__*/React.createElement(IconHistory, {
    size: 18,
    style: {
      color: 'var(--accent-active)'
    }
  }), " Latest Updates"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: () => setIsChangelogOpen(false),
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "modal-body"
  }, isLoadingCommits && /*#__PURE__*/React.createElement("div", {
    className: "loader-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "loader"
  }), /*#__PURE__*/React.createElement("p", {
    className: "loader-text"
  }, "Fetching updates from GitHub\u2026")), commitError && /*#__PURE__*/React.createElement("p", {
    className: "error-text"
  }, commitError), !isLoadingCommits && !commitError && apiCommits.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "muted-text"
  }, "No recent updates found."), !isLoadingCommits && !commitError && apiCommits.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "timeline"
  }, apiCommits.map(log => /*#__PURE__*/React.createElement("div", {
    key: log.sha,
    className: "timeline-item"
  }, /*#__PURE__*/React.createElement("div", {
    className: "timeline-dot"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '12px',
      marginBottom: '4px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "timeline-date"
  }, log.date), /*#__PURE__*/React.createElement("a", {
    href: log.url,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "timeline-link"
  }, "view commit")), /*#__PURE__*/React.createElement("ul", {
    className: "timeline-changes"
  }, log.changes.map((c, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: "timeline-change"
  }, c)))))))))), /*#__PURE__*/React.createElement(AnimatePresence, null, isRequestOpen && /*#__PURE__*/React.createElement(RequestUpdateModal, {
    onClose: () => setIsRequestOpen(false),
    showToast: showToast
  })), /*#__PURE__*/React.createElement(AnimatePresence, null, easterEggFound && /*#__PURE__*/React.createElement(EasterEggModal, {
    onClose: () => setEasterEggFound(false)
  })), /*#__PURE__*/React.createElement("div", {
    className: `toast ${toast.visible ? 'visible' : 'hidden'}`,
    role: "status",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-bg",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement(IconCheck, {
    size: 14,
    className: "toast-icon"
  }), toast.message), /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("p", {
    className: "footer-text"
  }, "Built for medical students \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: "https://github.com/veeohdi/lectures",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "footer-link"
  }, "GitHub"))));
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));
