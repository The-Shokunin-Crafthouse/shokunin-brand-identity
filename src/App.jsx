/**
 * App.jsx — Living brand reference site · shell.
 *
 * Layout mirrors the Sandbox "Color — DL" design: a sticky left rail
 * that scrolls on its own (brand lockup, four collapsible nav groups,
 * mode toggle, colophon foot) and a hash-routed main column, left-aligned
 * one gutter right of the rail and capped at the content measure. The
 * Color section is fully built; every other section renders a stub
 * (heading + placeholder, never blank).
 *
 * Theme is owned by ThemeProvider — the mode toggle flips data-theme
 * on <html>; every surface re-resolves from --sc-* without remount.
 */

import { useEffect, useId, useState } from 'react';
import { useTheme } from './theme/ThemeProvider.jsx';
import { Switch } from './components/Switch/Switch.jsx';
import { ColorSection } from './sections/ColorSection.jsx';
import { TypeSection } from './sections/TypeSection.jsx';
import { SpacingSection } from './sections/SpacingSection.jsx';
import { MotionSection } from './sections/MotionSection.jsx';
import { MarkSection } from './sections/MarkSection.jsx';
import {
  ButtonPage, StatusPillPage, CardPage, TextFieldPage, ToastPage, SwitchPage,
  AvatarPage, ProgressPage, TooltipPage, DividerPage, NavBarPage,
  SegmentedControlPage, FolderTabsPage, FileUploadPage, StepperPage, SliderPage, FaderPage, FaderBankPage, PhotoPage, WorkingMarkPage,
} from './sections/ComponentSections.jsx';
import {
  PlusFieldPage, SectionDividerPage, HeadingRulePage, PlusUnderlinePage, PlusProgressPage,
  PlusLoaderPage, PlusSkeletonPage, PlusTimelinePage, PlusBulletPage, PlusSeparatorPage,
  PlusThumbnailPage,
} from './sections/BrandElementSections.jsx';
import { SpecimenSection } from './sections/SpecimenSection.jsx';
import { RegisterSection } from './sections/RegisterSection.jsx';
import { DensitySection } from './sections/DensitySection.jsx';
import { HardRulesSection } from './sections/HardRulesSection.jsx';
import { PlusBullet } from './components/PlusBullet/PlusBullet.jsx';
import markLight from '../assets/logo/mark-icon-light.svg';
import markDark from '../assets/logo/mark-icon-dark.svg';
import styles from './App.module.css';

// Slash separator — always lighter than adjacent text per design rule.
function Slash() { return <span className={styles.slash}> / </span>; }

// Per-character slot-machine layers for nav-link labels.
// On link hover, every char's top layer slides up out of its overflow:hidden
// container; an identical-but-teal-colored bottom layer slides up into view.
// Per-character transition-delay creates the slot stagger.
function NavChars({ label }) {
  const chars = Array.from(label);
  return (
    <>
      {chars.map((ch, i) => (
        <span
          key={i}
          className={styles.navChar}
          style={{ '--nav-char-delay': `${i * 24}ms` }}
          aria-hidden="true"
        >
          <span className={styles.navCharLayer}>{ch === ' ' ? ' ' : ch}</span>
          <span className={`${styles.navCharLayer} ${styles.navCharLayerHover}`}>
            {ch === ' ' ? ' ' : ch}
          </span>
        </span>
      ))}
      <span className={styles.navLabelSr}>{label}</span>
    </>
  );
}

const NAV = [
  {
    ord: '01',
    label: 'Foundations',
    items: [
      { id: 'color', label: 'Color' },
      { id: 'type', label: 'Type' },
      { id: 'spacing', label: 'Spacing' },
      { id: 'motion', label: 'Motion' },
      { id: 'mark', label: 'Mark' },
    ],
  },
  {
    ord: '02',
    label: 'Components',
    items: [
      { id: 'button', label: 'Button' },
      { id: 'status-pill', label: 'StatusPill' },
      { id: 'card', label: 'Card' },
      { id: 'input', label: 'TextField' },
      { id: 'toast', label: 'Toast' },
      { id: 'switch', label: 'Switch' },
      { id: 'avatar', label: 'Avatar' },
      { id: 'progress', label: 'Progress' },
      { id: 'slider', label: 'Slider' },
      { id: 'fader', label: 'Fader' },
      { id: 'fader-bank', label: 'FaderBank' },
      { id: 'photo', label: 'Photo' },
      { id: 'tooltip', label: 'Tooltip' },
      { id: 'divider', label: 'Divider' },
      { id: 'navbar', label: 'NavBar' },
      { id: 'segmented-control', label: 'Segmented Control' },
      { id: 'folder-tabs', label: 'Folder Tabs' },
      { id: 'file-upload', label: 'File Upload' },
      { id: 'stepper', label: 'Stepper' },
      { id: 'working-mark', label: 'Working Mark' },
      { id: 'specimen', label: 'Specimen' },
    ],
  },
  {
    ord: '03',
    label: 'Brand elements',
    items: [
      { id: 'plus-field', label: 'Plus Field' },
      { id: 'section-divider', label: 'Section Divider' },
      { id: 'heading-rule', label: 'Heading Rule' },
      { id: 'plus-underline', label: 'Plus Underline' },
      { id: 'plus-progress', label: 'Plus Progress' },
      { id: 'plus-loader', label: 'Plus Loader' },
      { id: 'plus-skeleton', label: 'Plus Skeleton' },
      { id: 'plus-timeline', label: 'Plus Timeline' },
      { id: 'plus-bullet', label: 'Plus Bullet' },
      { id: 'plus-separator', label: 'Plus Separator' },
      { id: 'plus-thumbnail', label: 'Plus Thumbnail' },
    ],
  },
  {
    ord: '04',
    label: 'Voice',
    items: [
      { id: 'register', label: 'Register' },
      { id: 'density', label: 'Density' },
      { id: 'hard-rules', label: 'Hard rules' },
    ],
  },
];

// Chapter list per page id — drives the mobile slide-up menu.
const CHAPTERS = {
  color: [
    { id: 'ramp', label: 'The room', sub: 'warm-gray ladder', count: 13 },
    { id: 'shu', label: 'The signal', sub: 'teal', count: 10 },
    { id: 'status', label: 'Outside the band', sub: 'status', count: 4 },
    { id: 'tiers', label: 'Resolution', sub: 'three tiers', count: 4 },
    { id: 'contrast', label: 'Contrast', sub: 'measurement', count: 4 },
  ],
};

// id → { groupOrd, groupLabel, label } for stub headers + metabar crumbs.
const SECTION_INDEX = NAV.reduce((acc, group, gi) => {
  group.items.forEach((item, ii) => {
    acc[item.id] = {
      groupOrd: group.ord,
      groupLabel: group.label,
      label: item.label,
      crumb: `${group.ord} / ${String(group.items.length).padStart(2, '0')}`,
      position: `${String(ii + 1).padStart(2, '0')}`,
    };
  });
  return acc;
}, {});

const DEFAULT_SECTION = 'color';

// Built sections render their own component; every id not present here
// still falls through to the StubSection placeholder (never blank).
const SECTIONS = {
  color: ColorSection,
  type: TypeSection,
  spacing: SpacingSection,
  motion: MotionSection,
  mark: MarkSection,
  button: ButtonPage,
  'status-pill': StatusPillPage,
  card: CardPage,
  input: TextFieldPage,
  toast: ToastPage,
  switch: SwitchPage,
  avatar: AvatarPage,
  progress: ProgressPage,
  slider: SliderPage,
  fader: FaderPage,
  'fader-bank': FaderBankPage,
  photo: PhotoPage,
  tooltip: TooltipPage,
  divider: DividerPage,
  navbar: NavBarPage,
  'segmented-control': SegmentedControlPage,
  'folder-tabs': FolderTabsPage,
  'file-upload': FileUploadPage,
  stepper: StepperPage,
  'working-mark': WorkingMarkPage,
  specimen: SpecimenSection,
  'plus-field': PlusFieldPage,
  'section-divider': SectionDividerPage,
  'heading-rule': HeadingRulePage,
  'plus-underline': PlusUnderlinePage,
  'plus-progress': PlusProgressPage,
  'plus-loader': PlusLoaderPage,
  'plus-skeleton': PlusSkeletonPage,
  'plus-timeline': PlusTimelinePage,
  'plus-bullet': PlusBulletPage,
  'plus-separator': PlusSeparatorPage,
  'plus-thumbnail': PlusThumbnailPage,
  register: RegisterSection,
  density: DensitySection,
  'hard-rules': HardRulesSection,
};

// Renamed pages keep their old links: #alert opens Toast (decisions 2026-10-08).
const RENAMED = { alert: 'toast' };

function currentHash() {
  const raw = window.location.hash.replace(/^#/, '');
  const id = RENAMED[raw] ?? raw;
  return SECTION_INDEX[id] ? id : DEFAULT_SECTION;
}

function useHashRoute() {
  const [section, setSection] = useState(currentHash);
  useEffect(() => {
    const onChange = () => setSection(currentHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return section;
}

// Primary mark plus grid (assets/logo/mark-primary-*.svg geometry, 256 × 200).
// Drawn inline so the ground and marks resolve from tokens in both themes.
const MARK_PLUS_PATHS = [
  'M49 39 H60 V49 H49 V60 H39 V49 H28 V39 H39 V28 H49 V39 Z',
  'M105 39 H116 V49 H105 V60 H95 V49 H84 V39 H95 V28 H105 V39 Z',
  'M161 39 H172 V49 H161 V60 H151 V49 H140 V39 H151 V28 H161 V39 Z',
  'M217 39 H228 V49 H217 V60 H207 V49 H196 V39 H207 V28 H217 V39 Z',
  'M49 95 H60 V105 H49 V116 H39 V105 H28 V95 H39 V84 H49 V95 Z',
  'M105 95 H116 V105 H105 V116 H95 V105 H84 V95 H95 V84 H105 V95 Z',
  'M161 95 H172 V105 H161 V116 H151 V105 H140 V95 H151 V84 H161 V95 Z',
  'M49 151 H60 V161 H49 V172 H39 V161 H28 V151 H39 V140 H49 V151 Z',
  'M105 151 H116 V161 H105 V172 H95 V161 H84 V151 H95 V140 H105 V151 Z',
  'M161 151 H172 V161 H161 V172 H151 V161 H140 V151 H151 V140 H161 V151 Z',
  'M217 151 H228 V161 H217 V172 H207 V161 H196 V151 H207 V140 H217 V151 Z',
];

function BrandMark() {
  return (
    <svg className={styles.brandMark} viewBox="0 0 256 200" aria-hidden="true" focusable="false">
      <rect className={styles.brandMarkGround} width="256" height="200" />
      {MARK_PLUS_PATHS.map((d) => <path key={d} className={styles.brandMarkPlus} d={d} />)}
    </svg>
  );
}

// Nav groups are disclosures. Only the first group starts open, plus the
// group that holds the routed page so the current link is never hidden.
// State lives for this page load only (no localStorage).
function groupOrdFor(id) {
  return NAV.find((group) => group.items.some((item) => item.id === id))?.ord;
}

function useOpenGroups(active) {
  const [open, setOpen] = useState(() => new Set([NAV[0].ord, groupOrdFor(active)]));
  // A route into a collapsed group (a link in the page body, the mobile
  // menu) opens that group too; nothing the reader opened is closed.
  useEffect(() => {
    const ord = groupOrdFor(active);
    setOpen((prev) => (prev.has(ord) ? prev : new Set(prev).add(ord)));
  }, [active]);
  const toggle = (ord) => setOpen((prev) => {
    const next = new Set(prev);
    if (next.has(ord)) next.delete(ord); else next.add(ord);
    return next;
  });
  return [open, toggle];
}

function NavGroup({ group, active, isOpen, onToggle }) {
  const listId = `${useId()}-links`;
  return (
    <div className={`${styles.navGroup} ${isOpen ? styles.navGroupOpen : ''}`}>
      <h2 className={styles.navHeading}>
        <button
          type="button"
          className={styles.navToggle}
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={onToggle}
        >
          {group.label}
          <span className={styles.navToggleMark} aria-hidden="true" />
        </button>
      </h2>
      <div id={listId} className={styles.navList}>
        <div className={styles.navListInner}>
          {group.items.map((item) => {
            const isActive = item.id === active;
            return (
              <a
                key={item.id}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className={styles.navLabel}><NavChars label={item.label} /></span>
                {isActive && <PlusBullet accent className={styles.navTail} />}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Sidebar({ active }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  const [openGroups, toggleGroup] = useOpenGroups(active);
  return (
    <aside className={styles.sidebar} aria-label="Documentation navigation">
      <div className={styles.sidebarCard}>
        <a className={styles.brand} href="#color" aria-label="Shokunin Crafthouse — home">
          <BrandMark />
          <span className={styles.brandName}>Shokunin Crafthouse</span>
        </a>

        <nav className={styles.nav} aria-label="Sections">
          {NAV.map((group) => (
            <NavGroup
              key={group.ord}
              group={group}
              active={active}
              isOpen={openGroups.has(group.ord)}
              onToggle={() => toggleGroup(group.ord)}
            />
          ))}
        </nav>

        <div className={styles.modeRow}>
          <span className={styles.modeLabel}>
            Mode <span className={styles.modeState}>{isDark ? 'Dark' : 'Light'}</span>
          </span>
          <Switch checked={isDark} onChange={toggle} label="" glyphs={false} className={styles.modeSwitch} />
        </div>

        <div className={styles.sidebarFoot}>
          <span>© 2026</span>
          <span>SCDS-v.01</span>
        </div>
      </div>
    </aside>
  );
}

function MobileHeader({ active, isDark }) {
  const meta = SECTION_INDEX[active];
  return (
    <header className={styles.mobileHeader}>
      <div className={styles.mobileCrumb}>
        <span className={styles.mobileCrumbOrd}>{meta.groupOrd}</span>
        {meta.groupLabel}<Slash />{meta.label}
      </div>
      <div className={styles.mobileMeta}>
        <span>Spec<Slash />v1.2</span>
        <img className={styles.mobileMark} src={isDark ? markDark : markLight} alt="" />
      </div>
    </header>
  );
}

function MobileMenu({ active, open, onClose, onNav }) {
  const isOpen = open !== null;
  const chapters = CHAPTERS[active] || [];
  return (
    <>
      <div
        className={`${styles.mobileOverlay} ${isOpen ? styles.mobileOverlayOpen : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}
        role="dialog"
        aria-modal={isOpen}
        aria-hidden={!isOpen}
      >
        {open === 'pages' ? (
          <ul className={styles.mobileMenuList}>
            {NAV.flatMap((group) =>
              group.items.map((item) => (
                <li
                  key={item.id}
                  className={item.id === active ? styles.mobileMenuItemActive : undefined}
                >
                  <button
                    type="button"
                    className={styles.mobileMenuLink}
                    onClick={() => onNav(item.id)}
                  >
                    <span className={styles.mobileMenuLabel}>
                      {group.label}<Slash />{item.label}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : (
          <ul className={styles.mobileMenuList}>
            {chapters.length === 0 && <li className={styles.mobileMenuEmpty}>No chapters yet.</li>}
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button type="button" className={styles.mobileMenuLink} onClick={onClose}>
                  <span className={styles.mobileMenuLabel}>
                    <span className={styles.mobileMenuStep}>{String(i + 1).padStart(2, '0')}</span>
                    {c.label}<Slash />{c.sub}
                  </span>
                  <span className={styles.mobileMenuCount}>{c.count}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

function MobileBottomNav({ active, open, setOpen }) {
  const meta = SECTION_INDEX[active];
  const toggle = (id) => setOpen(open === id ? null : id);
  return (
    <nav className={styles.mobileBottomNav} aria-label="Mobile navigation">
      <button
        type="button"
        className={`${styles.mobileTab} ${open === 'crumb' ? styles.mobileTabActive : ''}`}
        onClick={() => toggle('crumb')}
      >
        {meta.groupLabel}<Slash />{meta.label}
      </button>
      <button
        type="button"
        className={`${styles.mobileTab} ${open === 'chapters' ? styles.mobileTabActive : ''}`}
        onClick={() => toggle('chapters')}
      >
        Chapters
      </button>
      <button
        type="button"
        className={`${styles.mobileTab} ${open === 'pages' ? styles.mobileTabActive : ''}`}
        onClick={() => toggle('pages')}
      >
        Pages
      </button>
    </nav>
  );
}

export default function App() {
  const active = useHashRoute();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [mobileOpen, setMobileOpen] = useState(null);
  const isMobileOpen = mobileOpen !== null;
  const goTo = (id) => {
    window.location.hash = id;
    setMobileOpen(null);
  };
  return (
    <div className={styles.site}>
      <Sidebar active={active} />
      <MobileHeader active={active} isDark={isDark} />
      <main className={`${styles.main} ${isMobileOpen ? styles.mainBlurred : ''}`}>
        <div className={styles.content}>
          {(() => {
            const Active = SECTIONS[active] || SECTIONS[DEFAULT_SECTION];
            return <Active />;
          })()}
        </div>
      </main>
      <MobileMenu
        active={active}
        open={mobileOpen}
        onClose={() => setMobileOpen(null)}
        onNav={goTo}
      />
      <MobileBottomNav active={active} open={mobileOpen} setOpen={setMobileOpen} />
    </div>
  );
}
