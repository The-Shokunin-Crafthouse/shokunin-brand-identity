/**
 * ComponentSections — the eleven primitive component pages (Button …
 * NavBar). Each renders ComponentPage with a config: the real Sprint 4
 * component in every documented state, the token-consumption table
 * (values resolved live), the usage rules, and the named decisions.
 * Specimen (3.12) lives in its own file — it composes all twelve.
 */

import { useState } from 'react';
import { ComponentPage } from './_kit/ComponentPage.jsx';
import { Slash, Accent, Em } from './_kit/Editorial.jsx';
import { Button } from '../components/Button/Button.jsx';
import { StatusPill } from '../components/StatusPill/StatusPill.jsx';
import { Card } from '../components/Card/Card.jsx';
import { TextField } from '../components/TextField/TextField.jsx';
import { EnvelopeSimple, MagnifyingGlass, MapPin, CalendarBlank, Check, Pause } from '@phosphor-icons/react';
import { Toast } from '../components/Toast/Toast.jsx';
import { Switch } from '../components/Switch/Switch.jsx';
import { Avatar } from '../components/Avatar/Avatar.jsx';
import { Progress } from '../components/Progress/Progress.jsx';
import { Slider } from '../components/Slider/Slider.jsx';
import { Fader } from '../components/Fader/Fader.jsx';
import { FaderBank } from '../components/FaderBank/FaderBank.jsx';
import { Photo } from '../components/Photo/Photo.jsx';
import { Tooltip } from '../components/Tooltip/Tooltip.jsx';
import { Divider } from '../components/Divider/Divider.jsx';
import { NavBar } from '../components/NavBar/NavBar.jsx';
import { SegmentedControl } from '../components/SegmentedControl/SegmentedControl.jsx';
import { FolderTabs } from '../components/FolderTabs/FolderTabs.jsx';
import { FileUpload } from '../components/FileUpload/FileUpload.jsx';
import { Stepper } from '../components/Stepper/Stepper.jsx';
import { WorkingMark } from '../components/WorkingMark/WorkingMark.jsx';
import avatarImg from '../../assets/logo/mark-icon-dark.png';
import photoImg from '../../assets/photo/mark-render.webp';

const noop = () => {};

/* ── 3.1 Button ──────────────────────────────────────────── */
export function ButtonPage() {
  return (
    <ComponentPage
      id="button" label="Button"
      eyebrow={<>Button<Slash />the move forward</>}
      title={<>One fill per view. <Accent>Hover</Accent> is where the accent <Em>lives.</Em></>}
      lead={<>Four variants on one hierarchy: primary fills, secondary outlines, ghost recedes, destructive warns. Weight is carried by fill, not by colour — so the single filled button on a surface is, by construction, the one thing to do next.</>}
      statesTitle="Six states, one button."
      callouts={[
        { title: 'Why outlined secondary', body: 'Secondary carries no fill so the primary’s fill is the only filled element on a surface. Hierarchy by fill, not by colour weight.' },
        { title: 'What it refused', body: 'No icon-only variant in Sprint 4. An icon button needs an accessible-name contract the label button does not — deferred rather than shipped half-resolved.' },
        { title: 'The token gap, and how it closed', body: 'The first loading state was a spinner ring. The motion layer had no continuous-rotation duration, so the ring borrowed --sc-motion-mode-duration (380ms). The ring is gone. Loading now draws the studio\'s WorkingMark at the arrow\'s size, and the mark keeps its own 1600ms beat. That beat stays a WorkingMark constant until a second component needs a loop of its own.' },
      ]}
      states={[
        { name: 'Primary', token: '--sc-shadow-control-key', render: <Button variant="primary" arrow>Start a project</Button> },
        { name: 'Secondary', token: '--sc-color-border-strong', render: <Button variant="secondary" arrow>View work</Button> },
        { name: 'Tertiary', token: '--sc-color-brand-accent-deep', render: <Button variant="tertiary">Cancel</Button> },
        { name: 'Destructive', token: '--sc-color-status-error', render: <Button variant="destructive">Delete draft</Button> },
        { name: 'Disabled', token: '--sc-color-text-disabled', render: <Button disabled>Unavailable</Button> },
        { name: 'Loading', token: '--sc-size-button-icon-lg', render: <Button loading>Saving</Button> },
        { name: 'Small · primary', token: '--sc-font-text-label-button-sm', render: <Button size="sm">Update</Button> },
        { name: 'Small · secondary', token: '--sc-space-component-padding-inline-button-sm', render: <Button size="sm" variant="secondary">Merge</Button> },
        { name: 'Small · tertiary', token: '--sc-space-component-padding-block-button-sm', render: <Button size="sm" variant="tertiary" arrow>View all</Button> },
        { name: 'Small · disabled', token: '--sc-size-button-icon-sm', render: <Button size="sm" disabled>Unavailable</Button> },
      ]}
      tokenRows={[
        { prop: 'Inline padding', token: '--sc-space-component-padding-inline-button-lg' },
        { prop: 'Block padding', token: '--sc-space-component-padding-block-md' },
        { prop: 'Inline padding · small', token: '--sc-space-component-padding-inline-button-sm' },
        { prop: 'Block padding · small', token: '--sc-space-component-padding-block-button-sm' },
        { prop: 'Label to arrow gap', token: '--sc-space-component-gap-md' },
        { prop: 'Radius', token: '--sc-radius-pill' },
        { prop: 'Border', token: '--sc-border-width-default' },
        { prop: 'Label type', token: '--sc-font-text-label-button-lg', light: '14/medium/2.0/0.02em' },
        { prop: 'Label type · small', token: '--sc-font-text-label-button-sm', light: '12/medium/2.0/0.02em' },
        { prop: 'Arrow and working mark', token: '--sc-size-button-icon-lg' },
        { prop: 'Arrow and working mark · small', token: '--sc-size-button-icon-sm' },
        { prop: 'Primary key fill', token: '--sc-color-surface-raised' },
        { prop: 'Key face shade', token: '--sc-color-control-key-shade', light: 'ink 5%', dark: 'ink 25%' },
        { prop: 'Key lift', token: '--sc-shadow-control-key', light: 'warm gray 50%, rim', dark: 'black 50%, rim 17%' },
        { prop: 'Primary and secondary label', token: '--sc-color-text-primary' },
        { prop: 'Primary hover fill', token: '--sc-color-control-key-hover-fill' },
        { prop: 'Primary hover label', token: '--sc-color-control-key-hover-ink' },
        { prop: 'Primary hover lift', token: '--sc-shadow-control-key-hover', light: 'same as key lift' },
        { prop: 'Primary press fill · tertiary label', token: '--sc-color-brand-accent-deep' },
        { prop: 'Key pressed', token: '--sc-shadow-control-key-pressed', light: 'warm gray 37%, inset', dark: 'black 38%, inset' },
        { prop: 'On-accent label', token: '--sc-color-text-on-accent' },
        { prop: 'Secondary outline', token: '--sc-color-border-strong' },
        { prop: 'Secondary hover fill', token: '--sc-color-surface-hover' },
        { prop: 'Hover accent', token: '--sc-color-interactive-hover' },
        { prop: 'Press accent', token: '--sc-color-interactive-active' },
        { prop: 'Destructive fill', token: '--sc-color-status-error' },
        { prop: 'Disabled fill', token: '--sc-color-surface-sunk' },
        { prop: 'Disabled text', token: '--sc-color-text-disabled' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Focus ring width', token: '--sc-border-width-focus' },
        { prop: 'Focus ring offset', token: '--sc-border-focus-offset' },
        { prop: 'Press scale', token: '--sc-motion-press-scale', light: '0.985' },
        { prop: 'Press motion', token: '--sc-motion-press-duration', light: '160ms · outStrong' },
        { prop: 'Release motion', token: '--sc-motion-press-release-duration', light: '220ms · springOut' },
        { prop: 'Hover motion', token: '--sc-motion-hover-duration', light: '200ms · quint-out' },
      ]}
      rulesTitle="Five rules that keep the hierarchy legible."
      rulesPremise="Specific to this button in this system — not generic guidance. Each protects the one-fill-per-view rule the whole component exists to enforce."
      rules={[
        { name: 'Destructive is never the primary CTA', text: 'It marks an action that removes or destroys. The primary CTA moves the workflow forward; the destructive variant ends or deletes. They never trade places.' },
        { name: 'One primary per view', text: 'The filled button is the single most important action on a surface. Two primaries is no primary — demote one to secondary.' },
        { name: 'Ghost is tertiary only', text: 'No fill, no border. Use it where a bordered button would crowd the layout — toolbars, inline actions, a cancel beside a save. Never for the main action.' },
        { name: 'Loading suppresses the handler', text: 'The click handler is removed while loading, not just visually disabled. A double-submit cannot happen by construction.' },
        { name: 'The accent is a hover state, never a resting one', text: 'Teal arrives on hover for secondary and deepens on press for primary. A button that rests teal would spend the brand signal on idle chrome.' },
      ]}
    />
  );
}

/* ── 3.2 StatusPill ──────────────────────────────────────── */
export function StatusPillPage() {
  return (
    <ComponentPage
      id="status-pill" label="StatusPill"
      eyebrow={<>StatusPill<Slash />the state of a thing</>}
      title={<>One pill for every status. <Em>The tone says how; the label says what.</Em></>}
      lead={<>A status pill names the state of a project, a milestone, a session or a deploy. It fills with its tone, or outlines where the page must stay quiet. The label is always the product&rsquo;s own word. A live or in-progress pill glows in its own hue and the glow breathes, so a glance tells you the thing is still running.</>}
      statesTitle="Seven tones, two weights."
      callouts={[
        { title: 'Tone and label, never a baked word', body: 'Each product names its own states. The pill brings the colour and the weight; the label comes from the product, so the portal, Studio PM and the brand site each read in their own words.' },
        { title: 'Live things breathe', body: 'Progress and live pills glow, the whole pill, and the glow pulses on the motion ladder. Reduced motion holds it lit and still, and the label still names the state. Only LIVE sets its label in capitals.' },
        { title: 'Filled or outline', body: 'Filled for the state that matters on a row. Outline where several pills sit together, or for a verdict on a check: the old Badge pass and fail are outline success and error.' },
      ]}
      states={[
        { name: 'Progress', token: '--sc-color-status-pill-progress-fill', render: <StatusPill tone="progress">In progress</StatusPill> },
        { name: 'Live', token: '--sc-color-status-pill-live-fill', render: <StatusPill tone="live">Live</StatusPill> },
        { name: 'Success', token: '--sc-color-status-pill-success-fill', render: <StatusPill tone="success" icon={Check}>Complete</StatusPill> },
        { name: 'Warning', token: '--sc-color-status-pill-warning-fill', render: <StatusPill tone="warning">Pending</StatusPill> },
        { name: 'Error', token: '--sc-color-status-pill-error-fill', render: <StatusPill tone="error">Failed</StatusPill> },
        { name: 'Info', token: '--sc-color-status-pill-info-fill', render: <StatusPill tone="info">Info</StatusPill> },
        { name: 'Neutral', token: '--sc-color-text-secondary', render: <StatusPill tone="neutral">Planned</StatusPill> },
        { name: 'Outline success', token: '--sc-color-status-success-ink', render: <StatusPill tone="success" emphasis="outline">Pass</StatusPill> },
        { name: 'Outline error', token: '--sc-color-status-error', render: <StatusPill tone="error" emphasis="outline">Fail</StatusPill> },
        { name: 'Outline warning', token: '--sc-color-status-warning-ink', render: <StatusPill tone="warning" emphasis="outline" icon={Pause}>Paused</StatusPill> },
      ]}
      tokenRows={[
        { prop: 'Inline padding', token: '--sc-space-component-padding-inline-status-pill' },
        { prop: 'Block padding', token: '--sc-space-component-padding-block-status-pill' },
        { prop: 'Gap', token: '--sc-space-component-gap-status-pill' },
        { prop: 'Radius', token: '--sc-radius-status-pill' },
        { prop: 'Outline edge', token: '--sc-border-width-default' },
        { prop: 'Label type', token: '--sc-font-text-label-chrome', light: 'label 11' },
        { prop: 'Tone fill', token: '--sc-color-status-pill-success-fill', light: 'one per tone' },
        { prop: 'Tone label', token: '--sc-color-status-pill-success-ink', light: 'one per tone, AA' },
        { prop: 'Glow', token: '--sc-size-status-pill-glow' },
        { prop: 'Planned dash', token: '--sc-size-status-pill-dash' },
        { prop: 'Pulse', token: '--sc-motion-status-pill-pulse-duration' },
        { prop: 'Glyph', token: '--sc-size-status-pill-icon' },
      ]}
      rulesTitle="Four rules for a pill that names a state."
      rules={[
        { name: 'Bring your own word', text: 'Pick the tone for how the state feels and write the label the product already uses. Never reach for a tone for its colour alone.' },
        { name: 'Glow means still running', text: 'The glow says work is happening now. A progress state that is only waiting turns it off with glow={false}. A plan is the neutral pill: no fill, a dashed edge.' },
        { name: 'One filled pill per row', text: 'A row of filled pills is a row of shouting. Fill the one that matters and outline the rest.' },
        { name: 'Short labels', text: 'One or two words. The tone categorises; the label only names the category.' },
      ]}
    />
  );
}

/* ── 3.3 Card ────────────────────────────────────────────── */
/* Glass bends what sits behind it, so its demo carries a backdrop. */
function GlassStage({ children }) {
  return (
    <div style={{ position: 'relative', padding: 'var(--sc-space-component-padding-md)', borderRadius: 'var(--sc-radius-card)', overflow: 'hidden', background: 'repeating-linear-gradient(135deg, var(--sc-color-atmosphere-celadon) 0 16px, var(--sc-color-atmosphere-river) 16px 32px)' }}>
      {children}
    </div>
  );
}

export function CardPage() {
  return (
    <ComponentPage
      id="card" label="Card"
      eyebrow={<>Card<Slash />flat or glass</>}
      title={<>Two styles. <Em>A flat surface, or glass.</Em></>}
      lead={<>A flat card is the floating surface with no border and no shadow. A glass card is liquid glass over whatever sits behind it, in three levels named for the surface: clear, frosted (the studio's Figma Glass setting) and thick. Each comes in a light tone, which lightens what is behind it, and a dark tone, which darkens it; by default the tone follows the theme. A soft shade cast down and to the right makes it float. Frost, tint and a rim lit from the top left are CSS; the refraction that bends the backdrop at the edge is an SVG filter the card builds for its own size.</>}
      statesTitle="Flat, and three glass levels in two tones."
      callouts={[
        { title: 'Flat is the default', body: 'Most cards hold reading content on the page ground. The floating surface separates them without a frame or a shadow.' },
        { title: 'Glass needs something behind it', body: 'Over a plain ground glass is only a tint and a rim. Use it where it sits over imagery, colour or content that scrolls beneath it.' },
        { title: 'Refraction is Chromium only', body: 'Only Chromium applies an SVG filter to the backdrop. Safari and Firefox keep the frost, tint and rim. Reduced transparency, more contrast and an engine with no backdrop filter all turn glass into the opaque flat card; forced colours draw an edge.' },
      ]}
      states={[
        { name: 'Flat', token: '--sc-color-card-flat', render: <Card><CardBody>The floating surface. No border, no shadow.</CardBody></Card> },
        { name: 'Clear · light', token: '--sc-color-card-glass-clear-light', render: <GlassStage><Card variant="glass" level="clear" tone="light"><CardBody>Thin frost, a light bend.</CardBody></Card></GlassStage> },
        { name: 'Frosted · light', token: '--sc-color-card-glass-frosted-light', render: <GlassStage><Card variant="glass" level="frosted" tone="light"><CardBody>The Figma Glass setting.</CardBody></Card></GlassStage> },
        { name: 'Thick · light', token: '--sc-color-card-glass-thick-light', render: <GlassStage><Card variant="glass" level="thick" tone="light"><CardBody>Heavy frost, the strongest bend.</CardBody></Card></GlassStage> },
        { name: 'Clear · dark', token: '--sc-color-card-glass-clear-dark', render: <GlassStage><Card variant="glass" level="clear" tone="dark"><CardBody>Clear glass that darkens.</CardBody></Card></GlassStage> },
        { name: 'Frosted · dark', token: '--sc-color-card-glass-frosted-dark', render: <GlassStage><Card variant="glass" level="frosted" tone="dark"><CardBody>Frosted glass that darkens.</CardBody></Card></GlassStage> },
        { name: 'Thick · dark', token: '--sc-color-card-glass-thick-dark', render: <GlassStage><Card variant="glass" level="thick" tone="dark"><CardBody>Thick glass that darkens.</CardBody></Card></GlassStage> },
        { name: 'Interactive · hover', token: '--sc-color-card-flat-hover', render: <Card interactive onClick={noop}><CardBody>Hover or focus me.</CardBody></Card> },
      ]}
      tokenRows={[
        { prop: 'Padding', token: '--sc-space-component-padding-card' },
        { prop: 'Radius', token: '--sc-radius-card' },
        { prop: 'Text', token: '--sc-color-text-primary' },
        { prop: 'Flat ground', token: '--sc-color-card-flat' },
        { prop: 'Flat hover ground', token: '--sc-color-card-flat-hover' },
        { prop: 'Glass tint (frosted, light tone)', token: '--sc-color-card-glass-frosted-light' },
        { prop: 'Glass tint (frosted, dark tone)', token: '--sc-color-card-glass-frosted-dark' },
        { prop: 'Glass rim and float (frosted)', token: '--sc-shadow-card-glass-frosted' },
        { prop: 'Glass frost (frosted)', token: '--sc-size-card-glass-frosted-frost', light: '9px' },
        { prop: 'Glass saturation (frosted)', token: '--sc-size-card-glass-frosted-saturation', light: '160' },
        { prop: 'Glass refraction (frosted)', token: '--sc-size-card-glass-frosted-refraction', light: '65' },
        { prop: 'Glass depth (frosted)', token: '--sc-size-card-glass-frosted-depth', light: '68' },
        { prop: 'Glass splay (frosted)', token: '--sc-size-card-glass-frosted-splay', light: '57' },
        { prop: 'Glass text halo (light tone)', token: '--sc-shadow-card-glass-text-light' },
        { prop: 'Glass hover veil (light tone)', token: '--sc-color-card-glass-hover-light' },
        { prop: 'Press scale', token: '--sc-motion-card-press-scale', light: '1' },
      ]}
      rulesTitle="Five rules for flat and glass."
      rules={[
        { name: 'Glass over something', text: 'Glass is for a layer that floats over content: imagery, colour or content that scrolls beneath it. Never the content layer itself; on a plain ground it reads as a tinted box, so use the flat card.' },
        { name: 'One glass layer', text: 'Never nest glass in glass or stack glass cards: each backdrop filter is a GPU pass, and stacked ones stutter on scroll. Group related controls inside one glass card.' },
        { name: 'The tone follows the theme, unless the backdrop says otherwise', text: 'By default (tone auto) light glass sits behind dark text and dark glass behind light text, so the glass pushes whatever is behind it away from the ink. Break the rule only where the backdrop already gives the text its contrast: dark glass over a pale backdrop in light mode, light glass over a deep one in dark mode. Measure the text over the brightest and darkest backdrop it will meet; reach for a heavier level, or the flat card, when it falls short.' },
        { name: 'Interactive gets a handler or it is not interactive', text: 'An interactive card renders a button. Use it only when there is a real action; a decorative interactive card is a focus trap with nothing to do.' },
        { name: 'One padding step', text: 'Card interiors pad with the card padding role. Tightening makes the card read as chrome; loosening wastes the surface.' },
      ]}
    />
  );
}
function CardBody({ children }) {
  return <span style={{ font: 'var(--sc-font-text-body-dense)', color: 'var(--sc-color-text-secondary)' }}>{children}</span>;
}

/* ── 3.4 TextField ───────────────────────────────────────────── */
function InputDemo({ initial = '', ...props }) {
  const [value, setValue] = useState(initial);
  return <TextField {...props} value={value} onChange={(e) => setValue(e.target.value)} onClear={() => setValue('')} />;
}

export function TextFieldPage() {
  return (
    <ComponentPage
      id="input" label="TextField"
      eyebrow={<>TextField<Slash />a filled field, titled above</>}
      title={<>The title sits above. <Accent>The field</Accent> is a quiet <Em>tinted box.</Em></>}
      lead={<>A filled field: a tinted box with no rule and no frame, holding the value with a leading icon, a prefix or suffix, a clear button and a trailing control where the field needs them. The title stays above it, left-aligned, with optional subcopy between the title and the field. Icons are Phosphor, bold.</>}
      statesTitle="Six states and the slots a field can carry."
      callouts={[
        { title: 'The title stays outside', body: 'The label sits above the box, left-aligned, and never moves into the field. Subcopy, when a field needs it, goes between the title and the box.' },
        { title: 'Focus is the system ring', body: 'The box has no rule to recolour, so focus draws the same ring every control uses. An error draws a hairline edge in the status colour and keeps it on focus.' },
        { title: 'Clear only when there is something to clear', body: 'A clearable field shows its clear button while it holds a value. The button names the field it clears for screen readers.' },
      ]}
      states={[
        { name: 'Default', token: '--sc-color-input-well', render: <InputDemo label="Full name" placeholder="Your name" /> },
        { name: 'Subcopy', token: '--sc-font-text-caption', render: <InputDemo label="Email address" description="We only use it for receipts." icon={EnvelopeSimple} placeholder="you@studio.com" /> },
        { name: 'Filled, clearable', token: '--sc-color-input-adornment', render: <InputDemo label="Search" icon={MagnifyingGlass} clearable initial="apple macbook pro 14" /> },
        { name: 'Prefix and suffix', token: '--sc-color-input-divider', render: <InputDemo label="Display" prefix="Size" suffix="inches" initial="14" /> },
        { name: 'On a raised surface', token: '--sc-color-input-well-raised', render: <div style={{ background: 'var(--sc-color-surface-raised)', padding: 'var(--sc-space-component-padding-md)', borderRadius: 'var(--sc-radius-card)' }}><InputDemo label="Name on card" surface="raised" placeholder="As it appears" /></div> },
        { name: 'Trailing icon', token: '--sc-size-input-icon', render: <InputDemo label="Date" trailing={CalendarBlank} initial="9 February, 2022" /> },
        { name: 'Focus (tab in)', token: '--sc-color-border-focus', render: <InputDemo label="Street" icon={MapPin} placeholder="4220 Joy Lane" /> },
        { name: 'Error', token: '--sc-color-status-error', render: <InputDemo label="Email address" icon={EnvelopeSimple} error="That isn’t an email yet." clearable initial="levi@" /> },
        { name: 'Disabled', token: '--sc-color-text-disabled', render: <InputDemo label="Disabled" icon={EnvelopeSimple} disabled placeholder="Unavailable" /> },
      ]}
      tokenRows={[
        { prop: 'Field fill', token: '--sc-color-input-well', light: 'white 46%', dark: 'white 15%' },
        { prop: 'Field corner', token: '--sc-radius-field', light: '8px' },
        { prop: 'Inline padding', token: '--sc-space-component-padding-inline-input', light: '16px' },
        { prop: 'Block padding', token: '--sc-space-component-padding-block-input', light: '12px' },
        { prop: 'Slot gap', token: '--sc-space-component-gap-input-inline', light: '16px' },
        { prop: 'Title → field gap', token: '--sc-space-component-gap-input', light: '4px' },
        { prop: 'Icon', token: '--sc-size-input-icon', light: '20px · Phosphor bold' },
        { prop: 'Clear mark', token: '--sc-size-input-clear', light: '16px · Phosphor bold' },
        { prop: 'Icons, suffix, clear', token: '--sc-color-input-adornment' },
        { prop: 'Prefix rule', token: '--sc-color-input-divider' },
        { prop: 'Value type', token: '--sc-font-text-body-default', light: '16 / regular' },
        { prop: 'Title type', token: '--sc-font-text-label-ui', light: '12 / medium' },
        { prop: 'Subcopy, helper', token: '--sc-font-text-caption', light: '13 / regular' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Error', token: '--sc-color-status-error' },
        { prop: 'Placeholder', token: '--sc-color-text-disabled' },
      ]}
      rulesTitle="Four rules for a field that stays quiet."
      rules={[
        { name: 'The title names the field', text: 'The label sits above and stays. Placeholders use disabled ink and vanish on input; they hint at format, they do not name the field.' },
        { name: 'Subcopy before, helper after', text: 'Guidance the user needs before typing goes in the subcopy under the title. Feedback about what they typed goes under the field, and an error replaces the helper.' },
        { name: 'Icons say what the field holds', text: 'A leading icon names the kind of value (search, email, place). A trailing icon is an action or a picker (reveal, copy, date). Both are Phosphor, bold.' },
        { name: 'No frame until it matters', text: 'The box carries no rule. Focus and error are the only states that draw an edge, so an edge always means something.' },
      ]}
    />
  );
}

/* ── 3.11 Toast (was Alert) ──────────────────────────────── */
/* A toast's plate is surface.raised, the same tone as a state cell, so every
 * demo sits on the page ground it is built for. */
function ToastStage({ children, backdrop = false }) {
  // The floating dismiss sits on each toast's top-right corner, 18px above and
  // 20px past the plate, so the stage leaves that room (stack.md, 24px).
  return (
    <div style={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--sc-space-layout-stack-md)', justifyItems: 'start', inlineSize: '100%', background: 'var(--sc-color-surface-page)', padding: 'var(--sc-space-layout-stack-md)', borderRadius: 'var(--sc-radius-card)' }}>
      {backdrop ? <ToastBackdrop /> : null}
      {children}
    </div>
  );
}

/* Something for the glass to sit over: type and two grounds. */
function ToastBackdrop() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: '0 55% 0 0', background: 'var(--sc-color-surface-sunk)' }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexWrap: 'wrap', alignContent: 'center', font: 'var(--sc-font-text-display-xs)', color: 'var(--sc-color-text-primary)', lineHeight: 1, wordBreak: 'break-all', opacity: 0.6 }}>SHOKUNIN CRAFTHOUSE SHOKUNIN CRAFTHOUSE SHOKUNIN</div>
    </div>
  );
}

const TOAST_LIVE = [
  ['success', 'Changes saved.'],
  ['info', 'Link copied to the clipboard.'],
  ['error', 'Upload failed. The file is over 20 MB.'],
];

/* The consumer owns the stack: a list in state, one region, removal in onDismiss. */
function ToastLiveDemo() {
  const [toasts, setToasts] = useState([]);
  const [n, setN] = useState(0);
  const add = () => {
    const [tone, message] = TOAST_LIVE[n % TOAST_LIVE.length];
    setToasts((list) => [...list, { id: n, tone, message }]);
    setN(n + 1);
  };
  return (
    <ToastStage>
      <Button variant="secondary" size="sm" onClick={add}>Show a toast</Button>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--sc-space-layout-stack-md)', inlineSize: '100%', justifyItems: 'start' }}>
        {toasts.map((t) => (
          <Toast key={t.id} tone={t.tone} placement="floating" onDismiss={() => setToasts((list) => list.filter((x) => x.id !== t.id))}>{t.message}</Toast>
        ))}
      </div>
    </ToastStage>
  );
}

export function ToastPage() {
  return (
    <ComponentPage
      id="toast" label="Toast" statesVariant="stack"
      eyebrow={<>Toast<Slash />one notification, two placements</>}
      title={<>A capsule says what happened. <Em>Then it gets out of the way.</Em></>}
      lead={<>Toast is the one notification in the system; it replaces Alert. A capsule plate, a tone badge and one message. Inline, it sits in the flow and stays. Floating, it rises in at the edge of the screen, carries a dismiss button and leaves on its own. A floating toast never holds a required action.</>}
      statesTitle="Four tones, two placements."
      callouts={[
        { title: 'Placement follows what the reader must do', body: 'Nothing to do: floating (saved, sent, copied, a non-blocking error). Something to read before going on, or a state that holds: inline. Anything the reader must act on belongs inline or in a dialog, never in a toast that leaves.' },
        { title: 'Colour informs, accessibility announces', body: 'Error and warning are assertive live regions (role="alert"); info and success are polite (role="status"). The badge glyph changes shape per tone and a hidden tone word leads the message, so colour never speaks alone.' },
        { title: 'Flat or glass, never a frame', body: 'Flat: the plate separates from the page by tone, and the floating plate by its shadow. Glass: frosted glass over whatever sits behind it, opaque again when transparency is turned down. No border, no status LED, no tinted banner.' },
      ]}
      states={[
        { name: 'Success · inline', token: '--sc-color-toast-badge-success', render: <ToastStage><Toast tone="success">Sprint 5 merged and deployed to brand.shokunincrafthouse.com.</Toast></ToastStage> },
        { name: 'Info · inline', token: '--sc-color-toast-badge-info', render: <ToastStage><Toast tone="info">The brand site rebuilds on every push to main.</Toast></ToastStage> },
        { name: 'Warning · inline', token: '--sc-color-toast-badge-warning', render: <ToastStage><Toast tone="warning">Two approval gates remain before this can merge.</Toast></ToastStage> },
        { name: 'Error · inline', token: '--sc-color-toast-badge-error', render: <ToastStage><Toast tone="error">Token build exited non-zero. The previous deploy is still live.</Toast></ToastStage> },
        { name: 'Floating · flat', token: '--sc-shadow-toast-plate', render: <ToastStage><Toast tone="success" placement="floating" autoDismiss={false}>Update published. Your client sees it now.</Toast><Toast tone="error" placement="floating" autoDismiss={false}>That didn’t save. Check your connection and try again.</Toast></ToastStage> },
        { name: 'Floating · glass', token: '--sc-color-toast-glass', render: <ToastStage backdrop><Toast tone="info" placement="floating" surface="glass" autoDismiss={false}>Draft saved. Only you can see this.</Toast><Toast tone="warning" placement="floating" surface="glass" autoDismiss={false}>Two approval gates remain before this can merge.</Toast></ToastStage> },
        { name: 'Glyph · outline (bold) or fill', token: '--sc-size-toast-icon', render: <ToastStage>{['success', 'error', 'warning', 'info'].map((t) => <Toast key={t} tone={t} placement="floating" glyph="fill" autoDismiss={false}>Filled glyph, {t}.</Toast>)}</ToastStage> },
        { name: 'Two lines max', token: '--sc-size-toast-lines', render: <ToastStage><Toast tone="error" placement="floating" autoDismiss={false}>Token build exited non-zero after the contrast check failed on three pairs. The previous deploy is still live and nothing has changed for visitors.</Toast></ToastStage> },
        { name: 'Floating · dismiss disabled', token: '--sc-color-toast-dismiss-ink-disabled', render: <ToastStage><Toast tone="info" placement="floating" autoDismiss={false} dismissDisabled>Sending. You can dismiss this once it lands.</Toast></ToastStage> },
        { name: 'Floating · live (hover, focus, press the x)', token: '--sc-motion-toast-hold', render: <ToastLiveDemo /> },
      ]}
      tokenRows={[
        { prop: 'Plate fill', token: '--sc-color-toast-surface' },
        { prop: 'Plate corner', token: '--sc-radius-toast-plate', light: 'capsule' },
        { prop: 'Block padding', token: '--sc-space-component-padding-block-toast' },
        { prop: 'Padding before badge', token: '--sc-space-component-padding-inline-toast-start' },
        { prop: 'Padding after dismiss', token: '--sc-space-component-padding-inline-toast-end' },
        { prop: 'Gap', token: '--sc-space-component-gap-toast' },
        { prop: 'Floating width', token: '--sc-size-toast-width' },
        { prop: 'Floating shadow', token: '--sc-shadow-toast-plate', light: '2 2 6 warm gray 50%', dark: '3 3 7 black 50%' },
        { prop: 'Badge', token: '--sc-size-toast-badge' },
        { prop: 'Success badge', token: '--sc-color-toast-badge-success' },
        { prop: 'Info badge', token: '--sc-color-toast-badge-info' },
        { prop: 'Warning badge', token: '--sc-color-toast-badge-warning' },
        { prop: 'Error badge', token: '--sc-color-toast-badge-error' },
        { prop: 'Badge glyph', token: '--sc-size-toast-icon' },
        { prop: 'Badge glyph ink', token: '--sc-color-toast-icon' },
        { prop: 'Message ink', token: '--sc-color-toast-text' },
        { prop: 'Message type', token: '--sc-font-text-toast-message', light: '14 / 150%' },
        { prop: 'Lines', token: '--sc-size-toast-lines', light: '2, then an ellipsis' },
        { prop: 'Glass tint', token: '--sc-color-toast-glass', light: 'white 24%', dark: 'black 32%' },
        { prop: 'Glass rim', token: '--sc-shadow-toast-glass', light: 'Card frosted', dark: 'Card frosted' },
        { prop: 'Glass frost', token: '--sc-size-toast-glass-frost' },
        { prop: 'Dismiss', token: '--sc-size-toast-dismiss' },
        { prop: 'Dismiss ground', token: '--sc-color-toast-dismiss-surface' },
        { prop: 'Dismiss hover ground', token: '--sc-color-toast-dismiss-hover' },
        { prop: 'Dismiss hover x', token: '--sc-color-toast-dismiss-ink-hover' },
        { prop: 'Dismiss x', token: '--sc-color-toast-dismiss-ink' },
        { prop: 'Dismiss x size', token: '--sc-size-toast-dismiss-icon' },
        { prop: 'Dismiss above the top edge', token: '--sc-size-toast-dismiss-offset-block' },
        { prop: 'Dismiss past the end edge', token: '--sc-size-toast-dismiss-offset-inline' },
        { prop: 'Rise', token: '--sc-size-toast-lift' },
        { prop: 'Enter and exit', token: '--sc-motion-toast-travel-duration', light: '200ms quint-out' },
        { prop: 'Hold', token: '--sc-motion-toast-hold', light: '6s, pauses inside' },
      ]}
      rulesTitle="Four rules for a message that knows when to leave."
      rules={[
        { name: 'One fact and the way forward, in two lines', text: 'The message states what happened and what to do next in one or two short sentences. It shows two lines at most, then an ellipsis; write it to fit. No title: the badge names the tone.' },
        { name: 'Match the role to the urgency', text: 'Error and warning interrupt (role="alert"); info and success wait (role="status"). A polite success that interrupts a screen reader is a bug.' },
        { name: 'Floating never holds a required action', text: 'A floating toast leaves after six seconds, so it can only confirm. A choice the reader must make goes inline or in a dialog. The hold pauses under the pointer and under focus, and Escape dismisses.' },
        { name: 'Error is for failures, not warnings', text: 'Reserve the error badge for something that broke or was rejected. A cautionary message is a warning; downgrading it keeps error meaningful.' },
      ]}
    />
  );
}

/* ── 3.9 Switch ──────────────────────────────────────────── */
export function SwitchPage() {
  return (
    <ComponentPage
      id="switch" label="Switch"
      eyebrow={<>Switch<Slash />Drams Standard Switch, at our size</>}
      title={<>On is teal. <Em>The knob is an object.</Em></>}
      lead={<>The switch is an immediate binary: it flips instantly, the brand accent fills the track when on, and a short mechanical click confirms it. The form follows the Drams Standard Switch, a recessed track under a lit, lifted knob, at 40 × 22 with a 15px knob. The knob travels on a spring, stretches with its speed and leans toward its target when pressed, tuned in sc-tune (record 2026-10-07-1539). Every measurement, including the knob’s inset, its travel and the I/O marks, is derived by calc() from the size tokens.</>}
      statesTitle="Three states, no magic numbers."
      callouts={[
        { title: 'Thumb math, not thumb constants', body: 'Resting inset is (track-height − thumb) / 2; travel is track-width − thumb − 2 × inset. The I and O marks centre in the free zone either side of the knob and ride one row that moves with it.' },
        { title: 'A knob, not a dot', body: 'A light-catching rim gradient over a softer face gradient, lifted by the Drams six-layer shadow scaled ×0.45. The track is recessed by an inset. Depth says “press me” without a border.' },
        { title: 'On reads without colour', body: 'The I mark appears on the accent; the O ring sits on the off ground. Position, mark and colour all agree, so the state survives colour-blindness and greyscale.' },
        { title: 'It clicks', body: 'Each flip plays the toggle sound (Drams 004 toggle switch, by 1042.Studio). SoundProvider turns every interaction sound off app-wide; sound={false} opts one switch out.' },
      ]}
      states={[
        { name: 'Off', token: '--sc-color-switch-track-off', render: <Switch checked={false} onChange={noop} label="Off" /> },
        { name: 'On', token: '--sc-color-brand-accent', render: <Switch checked onChange={noop} label="On" /> },
        { name: 'Disabled', token: '--sc-color-surface-sunk', render: <Switch disabled onChange={noop} label="Disabled" /> },
        { name: 'No glyphs', token: '--sc-color-switch-glyph-on', render: <Switch checked glyphs={false} onChange={noop} label="No glyphs" /> },
      ]}
      tokenRows={[
        { prop: 'Track width', token: '--sc-size-switch-track-width' },
        { prop: 'Track height', token: '--sc-size-switch-track-height' },
        { prop: 'Knob', token: '--sc-size-switch-thumb' },
        { prop: 'I / O mark', token: '--sc-size-switch-glyph' },
        { prop: 'I bar · O ring stroke', token: '--sc-border-width-default' },
        { prop: 'Radius', token: '--sc-radius-pill' },
        { prop: 'Off track', token: '--sc-color-switch-track-off' },
        { prop: 'Off track · hover', token: '--sc-color-switch-track-off-hover' },
        { prop: 'On track', token: '--sc-color-brand-accent' },
        { prop: 'On track · hover', token: '--sc-color-brand-accent-fill' },
        { prop: 'Disabled track', token: '--sc-color-surface-sunk' },
        { prop: 'Track recess', token: '--sc-shadow-switch-track', light: 'inset ink 25%', dark: 'inset black 45%' },
        { prop: 'Knob rim', token: '--sc-color-switch-thumb-rim-top' },
        { prop: 'Knob rim · base', token: '--sc-color-switch-thumb-rim-bottom' },
        { prop: 'Knob face', token: '--sc-color-switch-thumb-face-top' },
        { prop: 'Knob face · base', token: '--sc-color-switch-thumb-face-bottom' },
        { prop: 'Knob lift', token: '--sc-shadow-switch-thumb', light: '6 × ink 26–9%', dark: '6 × black 42–14%' },
        { prop: 'I mark', token: '--sc-color-switch-glyph-on' },
        { prop: 'O ring', token: '--sc-color-switch-glyph-off' },
        { prop: 'Label', token: '--sc-color-text-primary' },
        { prop: 'Disabled label', token: '--sc-color-text-disabled' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Focus ring width', token: '--sc-border-width-focus' },
        { prop: 'Focus ring offset', token: '--sc-border-focus-offset' },
        { prop: 'Label type', token: '--sc-font-text-body-default', light: '16/regular/1.5/0em' },
        { prop: 'Label offset', token: '--sc-size-switch-label-offset' },
        { prop: 'Switch to label gap', token: '--sc-space-component-gap-md' },
        { prop: 'Knob, marks and track travel', token: '--sc-motion-switch-travel-duration', light: '600ms' },
        { prop: 'Travel curve · quint-out where linear() is unsupported', token: '--sc-motion-switch-travel-easing', light: 'spring +3%' },
        { prop: 'Stretch / squash', token: '--sc-motion-switch-stretch', light: '1.06 / 0.15' },
        { prop: 'Press lean', token: '--sc-motion-switch-press-lean', light: '0.12 · 160ms' },
        { prop: 'Press scale', token: '--sc-motion-press-scale', light: '0.985' },
        { prop: 'Press motion', token: '--sc-motion-press-duration', light: '160ms · outStrong' },
      ]}
      rulesTitle="Four rules for an honest binary."
      rules={[
        { name: 'Switch is immediate, not deferred', text: 'Flipping it applies the change now. If a setting needs a save step, it is a checkbox in a form, not a switch.' },
        { name: 'On rests on the accent', text: 'The active track is teal — the deliberate exception to “the accent is never a resting state.” A committed toggle has earned the colour.' },
        { name: 'Disabled is visibly off the system', text: 'Disabled drops the track to sunk and flattens everything: no recess, no lift, no marks. It reads as switched-off-and-locked, never as merely off.' },
        { name: 'Label every switch', text: 'A switch with no label is a state with no name. The label says what is being turned on, in the body register, beside the control.' },
      ]}
    />
  );
}

/* ── 3.6 Avatar ──────────────────────────────────────────── */
export function AvatarPage() {
  return (
    <ComponentPage
      id="avatar" label="Avatar"
      eyebrow={<>Avatar<Slash />four sizes, one fallback</>}
      title={<>Image first. <Em>Initials when it fails.</Em></>}
      lead={<>The avatar is a circle at one of four token-driven sizes. An image fills it; when there is no image, or the image fails to load, it falls back to initials on the sunk ground. The fallback is automatic — a broken image never shows.</>}
      statesTitle="Four sizes, two contents."
      callouts={[
        { title: 'The initials ratio is a calc, not a token', body: 'Initials are sized at 40% of the avatar diameter via calc(). The 0.4 keeps the letters proportional as the size token moves — a layout ratio, documented so it stays visible.' },
        { title: 'Failure falls back silently', body: 'On <img onError> the component flips to initials. A broken-image glyph never reaches the user — the fallback is the same as the no-image path.' },
        { title: 'What it refused', body: 'No presence dot, no status ring in Sprint 4. Those are composition concerns that belong to whatever places the avatar, not to the primitive.' },
      ]}
      states={[
        { name: 'xs · 24', token: '--sc-size-avatar-xs', render: <Avatar size="xs" name="Levi Bahn" /> },
        { name: 'sm · 32', token: '--sc-size-avatar-sm', render: <Avatar size="sm" name="Levi Bahn" /> },
        { name: 'md · 48', token: '--sc-size-avatar-md', render: <Avatar size="md" name="Levi Bahn" /> },
        { name: 'lg · 64', token: '--sc-size-avatar-lg', render: <Avatar size="lg" name="Levi Bahn" /> },
        { name: 'Image', token: '--sc-radius-avatar', render: <Avatar size="lg" src={avatarImg} name="SC" /> },
        { name: 'Initials', token: '--sc-color-avatar-ground', render: <Avatar size="lg" name="Shokunin Crafthouse" /> },
      ]}
      tokenRows={[
        { prop: 'Size · xs', token: '--sc-size-avatar-xs' },
        { prop: 'Size · sm', token: '--sc-size-avatar-sm' },
        { prop: 'Size · md', token: '--sc-size-avatar-md' },
        { prop: 'Size · lg', token: '--sc-size-avatar-lg' },
        { prop: 'Radius', token: '--sc-radius-avatar' },
        { prop: 'Fallback ground', token: '--sc-color-avatar-ground' },
        { prop: 'Initials ink', token: '--sc-color-text-primary' },
        { prop: 'Initials type', token: '--sc-font-text-label-chrome', light: '11 / medium / caps' },
        { prop: 'Forced-colors edge', token: '--sc-border-width-default' },
      ]}
      rulesTitle="Four rules for a circle that never breaks."
      rules={[
        { name: 'Always pass a name', text: 'The name drives both the accessible label and the initials fallback. An avatar without a name is an unlabelled image and an empty circle waiting to happen.' },
        { name: 'Four sizes, no in-between', text: 'xs / sm / md / lg map to real layout roles — table row, default, prominent, feature. An off-ladder pixel size is a layout that has not decided what the avatar is for.' },
        { name: 'Initials are two characters', text: 'First and last initial, uppercase. One word gives its first two letters. More than two characters stops reading as a monogram.' },
        { name: 'The circle is fixed', text: 'No square or rounded-rect avatars. The pill radius is the form; changing it breaks the rhythm with every other avatar on the surface.' },
      ]}
    />
  );
}

/* ── 3.10 Progress ───────────────────────────────────────── */

// Slider demo: needs its own controlled value.
function SliderDemo({ initial = 0.3, label = 'Volume', disabled = false }) {
  const [value, setValue] = useState(initial);
  return (
    <div style={{ width: '100%' }}>
      <Slider value={value} onChange={setValue} label={label} disabled={disabled} />
    </div>
  );
}

export function ProgressPage() {
  return (
    <ComponentPage
      id="progress" label="Progress"
      eyebrow={<>Progress<Slash />three shapes, one fill</>}
      title={<>Bar, ring, steps. <Accent>Teal</Accent> is always the <Em>fill.</Em></>}
      lead={<>Three indicators for three situations: a bar for a single continuous task, a ring for a compact or circular slot, steps for a discrete sequence. All three fill with the brand accent against a deep-sunk track, and the circular ring decouples its drawing from its size by maths, not magic. Every one is read, never touched, so all three stay flat. A value the user sets is a Slider.</>}
      statesTitle="Three variants, one fill colour."
      callouts={[
        { title: 'The ring decouples size from drawing', body: 'The SVG viewBox is a unitless 0–100; real size flows from the size token. Stroke width maps via calc(stroke / diameter * 100) so the ratio holds as either token moves.' },
        { title: 'Steps carry three sub-states', body: 'Done, current, and resting each pull their own ink and border from the semantic layer. The connector fills as each step completes.' },
        { title: 'Accent fills, never frames', body: 'Teal is the progress itself; the track is always deep-sunk. Progress is the one place the accent measures quantity, not intent.' },
        { title: 'Fill never fully disappears', body: 'The bar renders fill width as max(value%, track-height) — at 0 the fill still reads as a small pill the size of the track, never a blank line (Drams #3/#4 Line Volume / Volume Visible Track).' },
      ]}
      states={[
        { name: 'Bar', token: '--sc-size-progress-bar-height', render: <div style={{ width: '100%' }}><Progress variant="bar" value={0.62} label="62 percent" /></div> },
        { name: 'Bar · tone progress, sunk track', token: '--sc-color-signal-progress', render: <div style={{ width: '100%' }}><Progress variant="bar" tone="progress" track="sunk" value={0.1} label="All models, 10 percent" /></div> },
        { name: 'Bar · tone warning, sunk track', token: '--sc-color-status-warning', render: <div style={{ width: '100%' }}><Progress variant="bar" tone="warning" track="sunk" value={0.84} label="84 percent" /></div> },
        { name: 'Circular', token: '--sc-size-progress-circular', render: <Progress variant="circular" value={0.7} label="70 percent" /> },
        { name: 'Step', token: '--sc-color-border-strong', render: <Progress variant="step" steps={4} current={2} /> },
      ]}
      tokenRows={[
        { prop: 'Bar height', token: '--sc-size-progress-bar-height' },
        { prop: 'Ring diameter', token: '--sc-size-progress-circular' },
        { prop: 'Ring stroke', token: '--sc-size-progress-circular-stroke' },
        { prop: 'Fill caps', token: '--sc-radius-pill' },
        { prop: 'Track', token: '--sc-color-surface-deep-sunk' },
        { prop: 'Fill', token: '--sc-color-brand-accent' },
        { prop: 'Done numeral', token: '--sc-color-text-on-accent' },
        { prop: 'Current numeral', token: '--sc-color-text-primary' },
        { prop: 'Resting numeral', token: '--sc-color-text-secondary' },
        { prop: 'Resting dot', token: '--sc-color-border-default' },
        { prop: 'Current dot', token: '--sc-color-border-strong' },
        { prop: 'Step gap', token: '--sc-space-component-gap-md' },
        { prop: 'Numeral type', token: '--sc-font-text-mono-chrome', light: 'mono 11 / caps' },
        { prop: 'Fill motion', token: '--sc-motion-reveal-duration', light: '200ms · quint-out' },
      ]}
      rulesTitle="Five rules for measuring with one colour."
      rules={[
        { name: 'Bar for one task, steps for a sequence', text: 'A continuous bar answers “how far”; numbered steps answer “which stage.” Using a bar for a multi-stage flow hides the stages the user needs to see.' },
        { name: 'The accent measures, the track holds', text: 'Fill is always teal, track always deep-sunk. Recolouring the fill by status would make progress compete with the alert system.' },
        { name: 'Circular for compact slots only', text: 'The ring is for a dashboard tile or an inline badge. For a page-width task, the bar reads the distance far better.' },
        { name: 'Steps are zero-based and honest', text: 'Current is the index in progress; everything before it is done, everything after resting. A “done” step the user has not finished is a lie the component must not tell.' },
        { name: 'A meter is never a control', text: 'Every variant is role="progressbar" and takes no drag or key. A value the user sets is a Slider: a progress bar a keyboard user can suddenly drag is a bug, not a feature.' },
      ]}
    />
  );
}

/* ── Slider ──────────────────────────────────────────────── */
export function SliderPage() {
  return (
    <ComponentPage
      id="slider" label="Slider"
      eyebrow={<>Slider<Slash />new · Drams #5</>}
      title={<>Progress is read. <Em>A slider is moved.</Em></>}
      lead={<>A value the user sets by dragging or by keys: Drams' Standard Volume as a recessed track with a physical thumb, lit from the top left. Split from the progress bar, which stays a flat meter. A click or an arrow key sends the thumb along a spring; a drag trails the pointer.</>}
      statesTitle="Five states on one track."
      callouts={[
        { title: 'The thumb rides inside the track', body: 'Its centre runs from half a thumb in from each end, and the fill ends under it, so 0 and 100 never hang the thumb off the track.' },
        { title: 'The thumb carries the contrast', body: 'Teal on the track sits under the non-text line. The thumb is the cue that says where the value is, so it is the part that clears it.' },
        { title: 'Fill never fully disappears', body: 'Fill width is floored at the track height, so 0 still reads as a small pill, never a blank line (Drams #3/#4).' },
      ]}
      states={[
        { name: 'Default / hover', token: '--sc-color-slider-fill-hover', render: <SliderDemo initial={0.3} /> },
        { name: 'Low value (min-fill)', token: '--sc-size-slider-track', render: <SliderDemo initial={0.02} label="Low value" /> },
        { name: 'Disabled', token: '--sc-color-slider-fill-disabled', render: <SliderDemo initial={0.4} label="Disabled" disabled /> },
      ]}
      tokenRows={[
        { prop: 'Track', token: '--sc-color-slider-track' },
        { prop: 'Track recess', token: '--sc-shadow-slider-track' },
        { prop: 'Track height', token: '--sc-size-slider-track' },
        { prop: 'Track height, dragging', token: '--sc-size-slider-track-active' },
        { prop: 'Hit-slop padding', token: '--sc-size-slider-hit-slop' },
        { prop: 'Fill', token: '--sc-color-slider-fill' },
        { prop: 'Fill hover', token: '--sc-color-slider-fill-hover' },
        { prop: 'Thumb', token: '--sc-size-slider-thumb' },
        { prop: 'Thumb face', token: '--sc-color-slider-thumb-face-top', light: '135deg' },
        { prop: 'Thumb lift', token: '--sc-shadow-slider-thumb' },
        { prop: 'Disabled', token: '--sc-color-slider-fill-disabled' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Seek motion', token: '--sc-motion-slider-travel-duration' },
        { prop: 'Drag motion', token: '--sc-motion-slider-drag-duration' },
      ]}
      rulesTitle="Three rules for a control you hold."
      rules={[
        { name: 'A slider sets, a meter reports', text: 'Use a Slider for a value the user chooses. For how far along something is, use Progress; it never takes a drag or a key.' },
        { name: 'Keys and pointer reach the same values', text: 'Arrows step, Shift steps further, Home and End jump to the bounds. Anything a drag can set, a keyboard can set.' },
        { name: 'Disabled is flat', text: 'A disabled slider loses its recess, its lift and its face. Losing the material is the signal.' },
      ]}
    />
  );
}

/* ── Fader · FaderBank · Photo (2026-12-30, from Kata) ─────── */
function FaderDemo({ initial = 0.2, ...rest }) {
  const [v, setV] = useState(initial);
  return <Fader label="Exposure" {...rest} value={v} onChange={setV} />;
}
/* Room for the lens, which rises above the part. */
const faderStage = { width: '100%', paddingTop: 'var(--sc-space-layout-stack-lg)' };

export function FaderPage() {
  return (
    <ComponentPage
      id="fader" label="Fader" statesVariant="stack"
      eyebrow={<>Fader<Slash />new, from Kata</>}
      title={<>Set the number, <Em>and see it.</Em></>}
      lead={<>A value set against a printed scale. A ribbed cap rides a recessed slot, a needle points at the ruler, and a round lens lifts the exact number above your finger while you hold the cap. Every step clicks, so turn your sound on and drag.</>}
      statesTitle="Three states, whole steps only."
      callouts={[
        { title: 'Fader or Slider', body: 'Use the Fader when the number matters, such as exposure or a price. The slim Slider stays for small spaces and rough amounts, such as volume.' },
        { title: 'The triangle is the set value', body: 'Pass a detent and a triangle marks it on the scale. It turns teal and the click becomes a knock when the cap lands on it.' },
        { title: 'Four clicks, from Kata', body: 'A light tick for a step, a firmer one every fifth, a knock at zero and at the set value, a thud at either end. SoundProvider turns them all off.' },
        { title: 'It needs room above', body: 'The lens rises about 80px over the ruler. Leave that space, and do not place a Fader at the top edge of a box that clips.' },
      ]}
      states={[
        { name: 'Default, with a set value', token: '--sc-color-fader-cap', render: <div style={faderStage}><FaderDemo detent={0.3} /></div> },
        { name: 'One-sided range', token: '--sc-size-fader-inset', render: <div style={faderStage}><FaderDemo initial={40} min={0} max={100} step={1} label="Grain" /></div> },
        { name: 'Disabled', token: '--sc-color-fader-cap-disabled', render: <div style={faderStage}><FaderDemo initial={-0.4} detent={0.3} disabled /></div> },
      ]}
      tokenRows={[
        { prop: 'Cap tint', token: '--sc-color-fader-cap' },
        { prop: 'Cap tint, hover', token: '--sc-color-fader-cap-hover' },
        { prop: 'Cap lift', token: '--sc-shadow-fader-cap' },
        { prop: 'Cap width', token: '--sc-size-fader-cap-width' },
        { prop: 'Cap height', token: '--sc-size-fader-cap-height' },
        { prop: 'Slot', token: '--sc-color-fader-slot' },
        { prop: 'Slot recess', token: '--sc-shadow-fader-slot' },
        { prop: 'Small ruler mark', token: '--sc-color-fader-tick' },
        { prop: 'Strong ruler mark and fill', token: '--sc-color-fader-tick-strong' },
        { prop: 'Needle', token: '--sc-color-fader-needle' },
        { prop: 'Lens', token: '--sc-color-fader-lens' },
        { prop: 'Lens size', token: '--sc-size-fader-lens' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
      ]}
      rulesTitle="Three rules for a control that shows its number."
      rules={[
        { name: 'Whole steps only', text: 'A drag, a click and a key land on the same values. The scale never shows a number the control cannot set.' },
        { name: 'Never hide the number', text: 'The value sits beside the name at rest and in the lens while you hold the cap, because your finger covers the place you are looking at.' },
        { name: 'The page still scrolls', text: 'A vertical swipe that starts on a Fader scrolls the page and puts the value back.' },
      ]}
    />
  );
}

const BANK_ITEMS = [
  { id: 'exposure', label: 'Exposure', value: 0.3 },
  { id: 'contrast', label: 'Contrast', value: -0.2 },
  { id: 'warmth', label: 'Warmth', value: 0.55 },
  { id: 'fade', label: 'Fade', value: 0.1 },
  { id: 'grain', label: 'Grain', value: -0.6 },
];

function FaderBankDemo({ disabled = false, withFader = false }) {
  const [items, setItems] = useState(BANK_ITEMS);
  const [selected, setSelected] = useState('exposure');
  const current = items.find((i) => i.id === selected);
  const edit = (value) => setItems((all) => all.map((i) => (i.id === selected ? { ...i, value } : i)));
  return (
    <div style={{ width: '100%', display: 'grid', gap: 'var(--sc-space-layout-stack-md)', paddingTop: withFader ? 'var(--sc-space-layout-stack-lg)' : undefined }}>
      {withFader && <Fader label={current.label} value={current.value} onChange={edit} />}
      <FaderBank label="Photo settings" items={items} selected={selected} onSelect={setSelected} disabled={disabled} />
    </div>
  );
}

export function FaderBankPage() {
  return (
    <ComponentPage
      id="fader-bank" label="FaderBank" statesVariant="stack"
      eyebrow={<>FaderBank<Slash />new, from Kata</>}
      title={<>Read the shape, <Em>not the list.</Em></>}
      lead={<>Five to seven settings as a row of small faders. The heights show the whole edit at a glance. Pick one, and the Fader above it changes that setting.</>}
      statesTitle="A bank, alone and with its Fader."
      callouts={[
        { title: 'It selects, it does not drag', body: 'A small fader is a button. Eighteen pixels is too small to set a value with a thumb, so the full Fader does that job.' },
        { title: 'Three cues for the selected one', body: 'A teal cap, darker type and an underline, so the choice never rests on colour alone.' },
        { title: 'Five to seven', body: 'Fewer reads better as a list. More than seven, and the names no longer fit at phone width.' },
      ]}
      states={[
        { name: 'With the Fader it drives', token: '--sc-color-fader-cap', render: <FaderBankDemo withFader /> },
        { name: 'Alone', token: '--sc-size-fader-bank-height', render: <FaderBankDemo /> },
        { name: 'Disabled', token: '--sc-color-fader-cap-disabled', render: <FaderBankDemo disabled /> },
      ]}
      tokenRows={[
        { prop: 'Height', token: '--sc-size-fader-bank-height' },
        { prop: 'Slot width', token: '--sc-size-fader-bank-slot' },
        { prop: 'Slot length', token: '--sc-size-fader-bank-travel' },
        { prop: 'Slot', token: '--sc-color-fader-slot' },
        { prop: 'Resting cap', token: '--sc-color-fader-bank-cap' },
        { prop: 'Selected cap', token: '--sc-color-fader-cap' },
        { prop: 'Cap drop', token: '--sc-shadow-fader-bank-cap' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
      ]}
      rulesTitle="Two rules for a bank."
      rules={[
        { name: 'One scale across the row', text: 'Give every item the same range, so equal heights mean equal amounts.' },
        { name: 'The number is spoken', text: 'Each button reads its name and its value. The picture is never the only way to learn it.' },
      ]}
    />
  );
}

export function PhotoPage() {
  return (
    <ComponentPage
      id="photo" label="Photo" statesVariant="stack"
      eyebrow={<>Photo<Slash />squircle corners</>}
      title={<>A photo has a squircle corner. <Em>Never a round one.</Em></>}
      lead={<>A round corner is a straight edge that suddenly becomes a circle. A squircle eases into the turn, the way an iPhone icon does. Every photo in the system takes this corner, at about the same size as the round one it replaces.</>}
      statesTitle="One curve, at any size."
      callouts={[
        { title: 'Why the number went from 8 to 16', body: 'A squircle starts its turn earlier and cuts less off. Sixteen pixels of squircle looks about as deep as eight pixels of round corner.' },
        { title: 'The same in every browser', body: 'Browsers that can draw a squircle do it themselves. The rest get the same curve as a mask.' },
        { title: 'Avatars stay circles', body: 'A face in a list is a person marker, not a photo on show.' },
      ]}
      states={[
        { name: 'Default', token: '--sc-radius-photo', render: <Photo src={photoImg} alt="The studio mark as a three-dimensional object" ratio="3 / 2" /> },
        { name: 'Small, with the radius set for the size', token: '--sc-radius-field', render: <div style={{ width: 'var(--sc-space-layout-stack-xl)' }}><Photo src={photoImg} alt="" ratio="1" radius="var(--sc-radius-field)" /></div> },
      ]}
      tokenRows={[
        { prop: 'Corner', token: '--sc-radius-photo' },
        { prop: 'Ground while loading', token: '--sc-color-surface-sunk' },
      ]}
      rulesTitle="Two rules for photo corners."
      rules={[
        { name: 'No border-radius on a photo', text: 'Use Photo, or compose the squircle class on the element that shows the photo. In SwiftUI, use a RoundedRectangle with the continuous style.' },
        { name: 'Shadow goes on a wrapper', text: 'The corner cuts away anything outside it, so a shadow on the photo itself does not show.' },
      ]}
    />
  );
}

/* ── 3.8 Tooltip ─────────────────────────────────────────── */
export function TooltipPage() {
  return (
    <ComponentPage
      id="tooltip" label="Tooltip" statesVariant="stack"
      eyebrow={<>Tooltip<Slash />a raised plate</>}
      title={<>A plate that grows <Em>out of what you point at.</Em></>}
      lead={<>A tooltip is a small raised plate: white in light mode, the dark key in dark, with a drop shadow lit from the top left. It grows out of the trigger point with a little spring and shrinks back into it when you leave. Hover or focus the targets below to raise them.</>}
      statesTitle="Two states (hover to raise them)."
      callouts={[
        { title: 'One shape, one shadow', body: 'The arrow is part of the plate: a rounded tip, with rounded corners where it meets the bubble. The drop shadow falls under both as one shape.' },
        { title: 'Hover and focus, not click', body: 'It opens on pointer-enter and on keyboard focus, so the tip is reachable without a mouse, and plays the reveal sound as it opens. It is a hint, never a control.' },
        { title: 'Above or below', body: 'placement="top" (the default) raises it over the trigger; placement="bottom" drops it under, with the arrow pointing up, for triggers near the top of the page such as a navigation bar.' },
        { title: 'Multi-line caps its width', body: 'A wrapping tip is capped at a readable measure via calc() of a layout token, so a long note never stretches into a banner.' },
      ]}
      states={[
        { name: 'Single-line', token: '--sc-color-tooltip-surface', render: <div style={tooltipStage}><Tooltip content="Saved to the binder."><span style={tooltipTarget}>Hover me</span></Tooltip></div> },
        { name: 'Multi-line', token: '--sc-space-layout-stack-xl', render: <div style={tooltipStage}><Tooltip multiline content="A longer note that wraps to two lines at the readable-measure cap."><span style={tooltipTarget}>Hover for more</span></Tooltip></div> },
        { name: 'Below', token: '--sc-space-component-gap-tooltip', render: <div style={tooltipStageBelow}><Tooltip placement="bottom" content="Opens under the trigger."><span style={tooltipTarget}>Hover me</span></Tooltip></div> },
      ]}
      tokenRows={[
        { prop: 'Ground', token: '--sc-color-tooltip-surface' },
        { prop: 'Text', token: '--sc-color-tooltip-text' },
        { prop: 'Drop shadow', token: '--sc-shadow-tooltip-plate' },
        { prop: 'Inline padding', token: '--sc-space-component-padding-inline-tooltip' },
        { prop: 'Block padding', token: '--sc-space-component-padding-block-tooltip' },
        { prop: 'Offset from trigger', token: '--sc-space-component-gap-tooltip' },
        { prop: 'Radius', token: '--sc-radius-tooltip' },
        { prop: 'Arrow', token: '--sc-size-tooltip-arrow' },
        { prop: 'Arrow tip / fillet', token: '--sc-size-tooltip-arrow-tip' },
        { prop: 'Lift', token: '--sc-size-tooltip-lift' },
        { prop: 'Body type', token: '--sc-font-text-caption', light: '13 / regular' },
        { prop: 'Multi-line cap', token: '--sc-space-layout-stack-xl' },
        { prop: 'Open and close', token: '--sc-motion-tooltip-travel-duration', light: '720ms · spring, 3% overshoot' },
        { prop: 'Grow from', token: '--sc-motion-tooltip-grow-from', light: '0, at the arrow tip' },
        { prop: 'Stretch / squash', token: '--sc-motion-tooltip-stretch', light: '2 / 2' },
      ]}
      rulesTitle="Four rules for a layer above the page."
      rules={[
        { name: 'A plate, never tinted', text: 'The tip is a raised plate on the system light. Giving it a status colour or the page surface collapses the layer back into the document.' },
        { name: 'A hint, not a home for actions', text: 'No buttons or links inside a tooltip. It vanishes on blur. Anything the user must click belongs in a popover, not here.' },
        { name: 'Reachable by keyboard', text: 'It opens on focus as well as hover. A tip that only a mouse can summon is content half the audience cannot read.' },
        { name: 'Short by default', text: 'Single-line, no period. Reach for multi-line only when one line genuinely cannot carry the note, and let the width cap hold.' },
      ]}
    />
  );
}
/* The state grid clips its overflow, so the raised tip needs room inside the
   cell: stack-xl plus stack-md above the trigger (the 24px offset and the
   8px arrow sit under a two-line tip), and the trigger centred so the tip's
   overhang clears both edges. The page uses the stack variant because a
   two-column cell at 768 is narrower than the 240 multi-line cap. */
const tooltipStage = { flex: 1, display: 'flex', justifyContent: 'center', paddingTop: 'calc(var(--sc-space-layout-stack-xl) + var(--sc-space-layout-stack-md))' };
// Room under the trigger for a placement="bottom" tip and its arrow.
const tooltipStageBelow = { flex: 1, display: 'flex', justifyContent: 'center', paddingBottom: 'calc(var(--sc-space-layout-stack-xl) + var(--sc-space-layout-stack-md))' };
const tooltipTarget = { font: 'var(--sc-font-text-body-default)', color: 'var(--sc-color-text-primary)', borderBottom: 'var(--sc-border-width-default) dashed var(--sc-color-border-strong)', cursor: 'help' };

/* ── 3.5 Divider ─────────────────────────────────────────── */
export function DividerPage() {
  return (
    <ComponentPage
      id="divider" label="Divider"
      eyebrow={<>Divider<Slash />the hairline</>}
      title={<>One rule weight. <Em>A label when the gap needs naming.</Em></>}
      lead={<>The divider is the quietest component in the system: a single hairline at the default border weight. It runs horizontal or vertical, and when a separation needs a name it carries a mono-caps label between two rules. No raw values touch it — every pixel is a token.</>}
      statesTitle="Three orientations."
      callouts={[
        { title: 'Mode handled by the cascade', body: 'The divider does no theme work itself. border-default and text-secondary flip in tokens.css, so the same component reads correctly in both modes for free.' },
        { title: 'The label sits in the chrome register', body: 'Its text is mono caps — the same apparatus voice as eyebrows and badges — so a labelled divider belongs to the chrome, not the body.' },
        { title: 'Vertical earns inline breathing room', body: 'A vertical divider adds a small inline gap so it never kisses the content on either side.' },
      ]}
      states={[
        { name: 'Horizontal', token: '--sc-color-border-default', render: <div style={{ width: '100%' }}><Divider /></div> },
        { name: 'With label', token: '--sc-font-text-mono-chrome', render: <div style={{ width: '100%' }}><Divider label="or" /></div> },
        { name: 'Vertical', token: '--sc-space-component-gap-sm', render: <span style={{ display: 'inline-flex', alignItems: 'center', font: 'var(--sc-font-text-body-dense)', color: 'var(--sc-color-text-secondary)' }}>Studio<Divider orientation="vertical" />Work<Divider orientation="vertical" />Contact</span> },
      ]}
      tokenRows={[
        { prop: 'Rule colour', token: '--sc-color-border-default' },
        { prop: 'Rule weight', token: '--sc-border-width-default' },
        { prop: 'Label type', token: '--sc-font-text-mono-chrome', light: 'mono 11 / caps' },
        { prop: 'Label colour', token: '--sc-color-text-secondary' },
        { prop: 'Inline / label gap', token: '--sc-space-component-gap-md' },
      ]}
      rulesTitle="Three rules for the quietest component."
      rules={[
        { name: 'One weight only', text: 'Dividers are the default border weight, never heavier. A bold divider competes with the content it is meant to separate.' },
        { name: 'Label only when the gap means something', text: 'Reach for the labelled divider when the separation has a name — “or”, a date, a section. A label on a purely visual break is noise.' },
        { name: 'Vertical needs height', text: 'A vertical divider only reads inside a row with height — between inline items or columns. On its own it collapses to nothing.' },
      ]}
    />
  );
}

/* ── 3.7 NavBar ──────────────────────────────────────────── */
export function NavBarPage() {
  const links = [
    { href: '#navbar', label: 'Work', current: true },
    { href: '#type', label: 'Studio' },
    { href: '#color', label: 'Contact' },
  ];
  return (
    <ComponentPage
      id="navbar" label="NavBar" statesVariant="stack"
      eyebrow={<>NavBar<Slash />current is the only accent</>}
      title={<>Links recede. <Accent>The current page</Accent> is the one that <Em>holds teal.</Em></>}
      lead={<>The navigation floats on the page ground and stays out of the way: resting links sit in ink, hover turns teal, and the current page — driven entirely by aria-current — is the single link that holds the accent. The compact variant folds the same links into a toggle for narrow chrome.</>}
      statesTitle="Two layouts, one link model."
      callouts={[
        { title: 'aria-current drives the colour', body: 'The current link is coloured by the [aria-current="page"] selector, not a class. Accessibility and appearance come from the same source of truth.' },
        { title: 'Floats on the page ground', body: 'The bar background matches the page surface, so it reads as floating above content rather than as a separate tinted band.' },
        { title: 'Compact folds, it does not shrink', body: 'The compact variant moves the same links into an expandable menu. Nothing is dropped — the link model is identical to desktop.' },
      ]}
      states={[
        { name: 'Desktop · horizontal', token: '--sc-color-brand-accent-ink', render: <NavBar brand={<span style={navBrand}>Shokunin</span>} links={links} trailing={<Button variant="secondary" arrow>Start a project</Button>} /> },
        { name: 'Compact · toggle', token: '--sc-space-layout-inset-md', render: <NavBar compact brand={<span style={navBrand}>Shokunin</span>} links={links} trailing={<Button variant="primary" arrow>Start</Button>} /> },
      ]}
      tokenRows={[
        { prop: 'Nav inset', token: '--sc-space-layout-inset-md' },
        { prop: 'Link padding', token: '--sc-space-component-padding-inline-md' },
        { prop: 'Inter-link gap', token: '--sc-space-component-gap-lg' },
        { prop: 'Hairline weight', token: '--sc-border-width-default' },
        { prop: 'Hairline colour', token: '--sc-color-border-default' },
        { prop: 'Nav ground', token: '--sc-color-surface-page' },
        { prop: 'Resting link', token: '--sc-color-text-primary' },
        { prop: 'Hover link', token: '--sc-color-interactive-hover' },
        { prop: 'Current link', token: '--sc-color-brand-accent-ink' },
        { prop: 'Link type', token: '--sc-font-text-body-dense', light: '14 / regular' },
        { prop: 'Brand type', token: '--sc-font-text-label-chrome', light: '11 / medium / caps' },
        { prop: 'Hover motion', token: '--sc-motion-hover-duration', light: '200ms' },
      ]}
      rulesTitle="Four rules for navigation that stays out of the way."
      rules={[
        { name: 'One current, marked by aria-current', text: 'Exactly one link carries aria-current="page", and that link — and only that link — holds the accent. The colour follows the attribute, never a hand-set class.' },
        { name: 'Resting links recede', text: 'Links sit in ink and turn teal only on hover. A nav where every link is coloured has no way to show where you are.' },
        { name: 'Float, do not band', text: 'The bar matches the page ground with a hairline underneath. A tinted nav band belongs to a louder system than this one.' },
        { name: 'Compact keeps the model', text: 'The toggle reveals the same links in the same order. Narrow chrome changes the layout, never the information.' },
      ]}
    />
  );
}
const navBrand = { font: 'var(--sc-font-text-label-chrome)', letterSpacing: 'var(--sc-font-text-label-chrome-letter-spacing)', textTransform: 'uppercase', color: 'var(--sc-color-text-primary)' };

/* ── NEW · SegmentedControl ──────────────────────────────── */

const VIEW_OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

const ON_YOU_OPTIONS = [
  { value: 'waiting', label: 'Waiting on you', count: 1 },
  { value: 'blocked', label: 'Blocked on you', count: 3 },
];

function SegmentedControlDemo({ defaultValue = 'week', disabled = false, options = VIEW_OPTIONS, size }) {
  const [value, setValue] = useState(defaultValue);
  return (
    <SegmentedControl
      options={options}
      value={value}
      onChange={setValue}
      disabled={disabled}
      size={size}
      label="View"
    />
  );
}

export function SegmentedControlPage() {
  return (
    <ComponentPage
      id="segmented-control" label="Segmented Control"
      eyebrow={<>Segmented Control<Slash />new · Drams #7</>}
      title={<>One of three. <Em>The fill slides, never the border.</Em></>}
      lead={<>A one-of-N selector for view and mode switches: Drams' 3-Way Slide Switch as a key in a recessed track, lit from the top left like the Button. The selected segment is the key. It travels on a spring when the selection moves, stretches with its speed, and leans toward a segment the moment you press it.</>}
      statesTitle="Five states, one radiogroup."
      callouts={[
        { title: 'The selection is the object you touch', body: 'The track sinks and the indicator rises with the Button key\'s lift and face, so the one thing you can move is the one thing with a shadow. The labels stay flat: they are read, not touched. Still no border. At this scale a hairline reads as a grid line, not a selection.' },
        { title: 'The indicator is measured, not divided', body: 'It does not assume equal-width segments. Its left and width come from the selected button in CSS pixels, re-measured on selection, option count, size and resize, so "Month" and "Day" can differ in width without the slide looking wrong.' },
        { title: 'Arrow keys select, not just focus', body: 'This is the WAI-ARIA radiogroup pattern, not a tab-through list. An arrow key moves focus and changes the value in one action, as a native radio group already does.' },
      ]}
      states={[
        { name: 'Default (2-way)', token: '--sc-color-segmented-control-indicator', render: <SegmentedControlDemo defaultValue="day" /> },
        { name: 'Selected · middle', token: '--sc-radius-pill', render: <SegmentedControlDemo defaultValue="week" /> },
        { name: 'Hover (hover a segment)', token: '--sc-color-text-primary', render: <SegmentedControlDemo defaultValue="month" /> },
        { name: 'Focus (tab to a segment)', token: '--sc-color-border-focus', render: <SegmentedControlDemo defaultValue="day" /> },
        { name: 'Active (hold a segment)', token: '--sc-motion-press-scale', render: <SegmentedControlDemo defaultValue="week" /> },
        { name: 'Disabled', token: '--sc-color-text-disabled', render: <SegmentedControlDemo defaultValue="week" disabled /> },
        { name: 'Large · with counts', token: '--sc-font-text-label-tab', render: <SegmentedControlDemo defaultValue="waiting" options={ON_YOU_OPTIONS} size="lg" /> },
      ]}
      tokenRows={[
        { prop: 'Track ground', token: '--sc-color-segmented-control-track' },
        { prop: 'Track recess', token: '--sc-shadow-segmented-control-track', light: 'inset ink 25%', dark: 'inset black 45%' },
        { prop: 'Indicator fill', token: '--sc-color-segmented-control-indicator' },
        { prop: 'Indicator face shade', token: '--sc-color-segmented-control-indicator-shade', light: 'ink 5%', dark: 'ink 25%' },
        { prop: 'Indicator lift', token: '--sc-shadow-segmented-control-indicator', light: 'warm gray 50%, rim', dark: 'black 50%, rim 17%' },
        { prop: 'Unselected text', token: '--sc-color-text-secondary' },
        { prop: 'Selected and hover text', token: '--sc-color-text-primary' },
        { prop: 'Disabled text', token: '--sc-color-text-disabled' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Focus ring width', token: '--sc-border-width-focus' },
        { prop: 'Focus ring offset', token: '--sc-border-focus-offset' },
        { prop: 'Forced-colors track edge', token: '--sc-border-width-default' },
        { prop: 'Radius', token: '--sc-radius-pill' },
        { prop: 'Segment gap', token: '--sc-space-component-gap-sm' },
        { prop: 'Track inset', token: '--sc-space-component-padding-sm' },
        { prop: 'Segment inline padding', token: '--sc-space-component-padding-inline-segmented-control' },
        { prop: 'Segment inline padding · small', token: '--sc-space-component-padding-inline-segmented-control-sm' },
        { prop: 'Segment inline padding · large', token: '--sc-space-component-padding-inline-segmented-control-lg' },
        { prop: 'Segment block padding', token: '--sc-space-component-padding-block-segmented-control' },
        { prop: 'Segment block padding · small', token: '--sc-space-component-padding-block-segmented-control-sm' },
        { prop: 'Segment block padding · large', token: '--sc-space-component-padding-block-segmented-control-lg' },
        { prop: 'Label type', token: '--sc-font-text-body-dense', light: '14 / regular' },
        { prop: 'Label type · small', token: '--sc-font-text-label-ui', light: '12 / bold / 0.04em' },
        { prop: 'Label type · large', token: '--sc-font-text-label-tab', light: '13 / medium' },
        { prop: 'Label to count gap', token: '--sc-space-component-gap-lg' },
        { prop: 'Indicator travel', token: '--sc-motion-segmented-control-travel-duration', light: '600ms · spring +3%' },
        { prop: 'Stretch / squash', token: '--sc-motion-segmented-control-stretch', light: '0.45 / 0.2' },
        { prop: 'Press lean', token: '--sc-motion-segmented-control-press-lean', light: '0.15 · 160ms' },
        { prop: 'Press scale', token: '--sc-motion-press-scale', light: '0.985' },
        { prop: 'Press motion', token: '--sc-motion-press-duration', light: '160ms · outStrong' },
        { prop: 'Release motion', token: '--sc-motion-press-release-duration', light: '220ms · springOut' },
        { prop: 'Text motion', token: '--sc-motion-hover-duration', light: '200ms · quint-out' },
      ]}
      rulesTitle="Four rules for a selector that never argues with a border."
      rules={[
        { name: 'One of N, always exactly one', text: 'A segmented control always has a selection. There is no "none" state. If the UI needs an unset or "all" option, add it as its own segment rather than letting nothing be checked.' },
        { name: 'The key is the only signal', text: 'Selection reads by the key under the label and the label\'s ink. Never add a stroke to make it clearer: a border on the track or the key reads as a grid line and flattens the material. The one exception is forced colors, where the shadows drop and a system edge takes their place.' },
        { name: 'Options stay short', text: 'Segment labels are one word or a short numeral (Day, Week, Month; 1, 2, 3). A segment that wraps to two lines has outgrown this component. Reach for tabs or a select instead.' },
        { name: 'Never nest a segmented control in a segmented control', text: 'It is a flat, single-level chooser. A control that needs sub-choices per segment is describing a different information architecture, not a sizing problem.' },
      ]}
    />
  );
}

/* ── NEW · FolderTabs ────────────────────────────────────── */

const panelText = { margin: 0, font: 'var(--sc-font-text-body-dense)', color: 'var(--sc-color-text-secondary)' };

const FOLDER_ITEMS = [
  { value: 'post', label: 'Post', content: <p style={panelText}>The post sits on the same sheet as its tab. Select Post and the panel's top-left corner squares off.</p> },
  { value: 'comments', label: 'Comments', content: <p style={panelText}>Twelve comments. The tab curves out into the panel on both sides, one ring around both.</p> },
  { value: 'files', label: 'Files', content: <p style={panelText}>Three files attached.</p> },
];

const FOLDER_ITEMS_DISABLED = FOLDER_ITEMS.map((item) => (item.value === 'files' ? { ...item, disabled: true } : item));

const FOLDER_ITEMS_LONG = ['Overview', 'Activity', 'Members', 'Files', 'Reports', 'Settings', 'Billing', 'Integrations', 'Webhooks'].map((name) => ({
  value: name.toLowerCase(),
  label: name,
  content: <p style={panelText}>{name}. The row is wider than its box, so it scrolls: the edges fade, a mouse gets a key on each side with more tabs, and the selected tab is always scrolled clear of the fade.</p>,
}));

function FolderTabsDemo({ defaultValue = 'comments', items = FOLDER_ITEMS }) {
  return (
    <div style={{ inlineSize: '100%', maxInlineSize: 'calc(var(--sc-p-space-64) * 5)' }}>
      <FolderTabs items={items} defaultValue={defaultValue} label="Post views" />
    </div>
  );
}

export function FolderTabsPage() {
  return (
    <ComponentPage
      id="folder-tabs" label="Folder Tabs"
      eyebrow={<>Folder Tabs<Slash />new · Ariakit reel</>}
      title={<>A tab and its panel, <Em>one sheet.</Em></>}
      lead={<>Tabs drawn as folder tabs. The selected tab shares its panel's fill and edge, and curves outward where it meets the panel. CSS cannot curve a corner outward, so each foot is a box the size of the radius painted by one radial gradient: Ariakit's four steps, transcribed exactly.</>}
      statesTitle="Five states, one tablist."
      callouts={[
        { title: 'The curve is a gradient, not a mask', body: 'A pseudo-element the size of the radius sits at each foot of the selected tab. One radial gradient fills it outside a circle on its outer top corner, so the tab flares into the panel with no SVG and no clip path.' },
        { title: 'The edge lands on the circle', body: 'The ring runs from r minus one pixel to r. Its inner column lines up with the tab side and its bottom row with the panel top, and every stop moves a fifth of a pixel either side so the arc antialiases like a border does.' },
        { title: 'The first tab squares the corner', body: 'When the first tab is selected, one :has() selector sets the panel\'s top-left radius to zero and drops that tab\'s left curve, which would otherwise hang in the air past the panel.' },
      ]}
      states={[
        { name: 'Default (middle selected)', token: '--sc-color-folder-tabs-surface', render: <FolderTabsDemo defaultValue="comments" /> },
        { name: 'First tab selected', token: '--sc-radius-folder-tabs', render: <FolderTabsDemo defaultValue="post" /> },
        { name: 'Hover (hover a tab)', token: '--sc-color-text-primary', render: <FolderTabsDemo defaultValue="files" /> },
        { name: 'Focus (tab to the tablist)', token: '--sc-color-border-focus', render: <FolderTabsDemo defaultValue="comments" /> },
        { name: 'Active (hold a tab)', token: '--sc-motion-press-scale', render: <FolderTabsDemo defaultValue="comments" /> },
        { name: 'Disabled tab', token: '--sc-color-text-disabled', render: <FolderTabsDemo defaultValue="post" items={FOLDER_ITEMS_DISABLED} /> },
        { name: 'Overflow (scroll, wheel or arrow keys)', token: '--sc-shadow-control-key', render: <FolderTabsDemo defaultValue="overview" items={FOLDER_ITEMS_LONG} /> },
      ]}
      tokenRows={[
        { prop: 'Sheet fill (tab, curves, panel)', token: '--sc-color-folder-tabs-surface' },
        { prop: 'Sheet edge', token: '--sc-color-folder-tabs-edge' },
        { prop: 'Edge width', token: '--sc-border-width-default', light: '1px' },
        { prop: 'Radius and curve box', token: '--sc-radius-folder-tabs', light: '12px' },
        { prop: 'Unselected label', token: '--sc-color-text-secondary' },
        { prop: 'Selected and hover label', token: '--sc-color-text-primary' },
        { prop: 'Disabled label', token: '--sc-color-text-disabled' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Label type', token: '--sc-font-text-label-tab', light: '13 / medium' },
        { prop: 'Tab inline padding', token: '--sc-space-component-padding-inline-md', light: '12px' },
        { prop: 'Tab block padding', token: '--sc-space-component-padding-block-md', light: '8px' },
        { prop: 'Tab gap', token: '--sc-space-component-gap-sm', light: '4px' },
        { prop: 'Panel padding', token: '--sc-space-layout-inset-sm', light: '16px' },
        { prop: 'Press scale', token: '--sc-motion-press-scale' },
        { prop: 'Text motion', token: '--sc-motion-hover-duration' },
        { prop: 'Scroll key face', token: '--sc-color-surface-raised' },
        { prop: 'Scroll key lift', token: '--sc-shadow-control-key' },
        { prop: 'Scroll key hover', token: '--sc-color-control-key-hover-fill' },
        { prop: 'Scroll key size', token: '--sc-size-icon-sm', light: '16 + 2 × 8 = 32px' },
        { prop: 'Fade and scroll-padding', token: '--sc-space-component-gap-md', light: 'key + 8 = 40px (touch 24px)' },
      ]}
      rulesTitle="Three rules for a tab that belongs to its panel."
      rules={[
        { name: 'The edge is an exception, not a precedent', text: 'SCDS boxes are fills. The ring here is the reel\'s step 2, kept because the curve needs a line to follow. Set the edge token to the surface token for a fill-only sheet; nothing else changes.' },
        { name: 'A long row scrolls, never wraps', text: 'From Ariakit\'s scrollable-tabs post: the edges fade, a mouse gets a key on each side with more tabs, the fade and key grow in as the first tab leaves, a spent key stays under the pointer so a fast click hits nothing, and scroll-padding keeps the focused tab clear of the fade.' },
        { name: 'Press the label, never the tab', text: 'The tab is joined to the panel by its curves. Scaling it would tear the join, so only the label takes the press.' },
      ]}
    />
  );
}

/* ── NEW · FileUpload ────────────────────────────────────── */

const MB = 1024 * 1024;

/* A pretend network for the docs: about 1.6 MB/s with jitter, honours the
   abort signal, resumes from resumeFrom. `failAt` stops it once at that
   fraction with the reel's reason. */
function simulatedUpload({ failAt } = {}) {
  let failed = false;
  return (file, { onProgress, signal, resumeFrom = 0 }) => new Promise((resolve, reject) => {
    let sent = resumeFrom;
    const tick = () => {
      if (signal.aborted) { reject(new DOMException('Aborted', 'AbortError')); return; }
      const rate = 1.6 * MB * (0.7 + Math.random() * 0.6);
      sent = Math.min(file.size, sent + rate * 0.1);
      if (failAt && !failed && sent >= file.size * failAt) {
        failed = true;
        onProgress(Math.ceil(file.size * failAt), file.size);
        reject(new Error('The connection dropped.'));
        return;
      }
      onProgress(sent, file.size);
      if (sent >= file.size) resolve({ ok: true });
      else setTimeout(tick, 100);
    };
    setTimeout(tick, 100);
  });
}

const fakeFile = (name, size, type) => new File([new Uint8Array(Math.min(size, 64))], name, { type });
/* new File() takes its size from its bytes; the docs file only has to say it is big. */
const bigFile = (name, size, type) => Object.defineProperty(fakeFile(name, size, type), 'size', { value: size });

const UPLOAD_ACCEPT = 'image/*,.pdf';
const UPLOAD_MAX = 25 * MB;

function FileUploadDemo(props) {
  return (
    <div style={{ inlineSize: '100%', maxInlineSize: 'calc(var(--sc-p-space-64) * 6)' }}>
      <FileUpload accept={UPLOAD_ACCEPT} maxSize={UPLOAD_MAX} upload={simulatedUpload()} {...props} />
    </div>
  );
}

export function FileUploadPage() {
  return (
    <ComponentPage
      id="file-upload" label="File Upload"
      eyebrow={<>File Upload<Slash />new · designmotionhq reel</>}
      title={<>It has to <Em>answer back.</Em></>}
      lead={<>A dropzone and its file list. Four signals from designmotionhq's file-upload reel: the zone reacts before the drop, progress is a number with time left and speed, a failed upload stops in place and retries without a second pick, and a finished image shows its own pixels.</>}
      statesTitle="Five zone states, two drag states, five row states."
      statesVariant="stack"
      callouts={[
        { title: 'Three signals before the drop', body: 'An accepted drag lights an inset teal ring, a halo and a glow, and the copy turns to Release to upload. A drag the zone will refuse tints it in the error fill and says why. The browser gives the type during a drag, not the name, so the zone checks the type then and the name on drop.' },
        { title: 'A spinner hides the truth', body: 'Each row shows percent, bytes sent of bytes total, time left and speed, measured over the last three seconds so a stall reads as a stall. Time left waits for one second of data instead of guessing.' },
        { title: 'Never make them start over', body: 'A failed row stops at the percent it reached, keeps the file and offers Retry. With resumable, Retry hands upload the bytes already sent; without it, the copy says Retry sends it again. Nobody picks the file twice.' },
      ]}
      states={[
        { name: 'Default (drop a file or click)', token: '--sc-color-file-upload-well', render: <FileUploadDemo /> },
        { name: 'Hover', token: '--sc-color-surface-hover', render: <FileUploadDemo /> },
        { name: 'Focus (tab to the zone)', token: '--sc-color-border-focus', render: <FileUploadDemo /> },
        { name: 'Active (hold the zone)', token: '--sc-motion-press-scale', render: <FileUploadDemo /> },
        { name: 'Disabled', token: '--sc-color-text-disabled', render: <FileUploadDemo disabled /> },
        { name: 'Drag, accepted', token: '--sc-shadow-file-upload-drag', render: <FileUploadDemo previewDrag="accept" /> },
        { name: 'Drag, refused', token: '--sc-color-file-upload-well-reject', render: <FileUploadDemo previewDrag="reject" /> },
        { name: 'Uploading (held at 62%)', token: '--sc-color-brand-accent', render: <FileUploadDemo initialItems={[{ name: 'demo-recording.mp4', size: 48 * MB, type: 'video/mp4', status: 'uploading', loaded: 29.8 * MB, speed: 1.9 * MB, eta: 9.6 }]} /> },
        { name: 'Stopped at 90% (Retry resumes)', token: '--sc-color-status-warning', render: <FileUploadDemo resumable upload={simulatedUpload()} initialItems={[{ name: 'demo-recording.mp4', size: 12 * MB, type: 'video/mp4', status: 'failed', loaded: 10.8 * MB, error: 'The connection dropped.', file: bigFile('demo-recording.mp4', 12 * MB, 'video/mp4') }]} /> },
        { name: 'Live: drops at 90%, then Retry', token: '--sc-color-status-error-ink', render: <FileUploadDemo resumable upload={simulatedUpload({ failAt: 0.9 })} /> },
        { name: 'Refused before upload', token: '--sc-color-status-error-ink', render: <FileUploadDemo initialItems={[{ name: 'hero-master.psd', size: 140 * MB, type: 'image/vnd.adobe.photoshop', status: 'refused', error: 'hero-master.psd is 140 MB. The limit is 25 MB.' }]} /> },
        { name: 'Done, image and file', token: '--sc-color-file-upload-thumb', render: <FileUploadDemo initialItems={[{ name: 'IMG_4032.png', size: 2.4 * MB, type: 'image/png', status: 'done', loaded: 2.4 * MB, previewUrl: avatarImg }, { name: 'brief-v3.pdf', size: 860 * 1024, type: 'application/pdf', status: 'done', loaded: 860 * 1024 }]} /> },
      ]}
      tokenRows={[
        { prop: 'Zone fill', token: '--sc-color-file-upload-well' },
        { prop: 'Zone recess', token: '--sc-shadow-file-upload-well' },
        { prop: 'Zone hover fill', token: '--sc-color-surface-hover' },
        { prop: 'Accepted drag fill', token: '--sc-color-file-upload-well-drag' },
        { prop: 'Accepted drag ring and glow', token: '--sc-shadow-file-upload-drag' },
        { prop: 'Accepted drag ink', token: '--sc-color-brand-accent-ink' },
        { prop: 'Refused drag fill', token: '--sc-color-file-upload-well-reject' },
        { prop: 'Refused ink and row reason', token: '--sc-color-status-error-ink' },
        { prop: 'Corner', token: '--sc-radius-file-upload', light: '8px' },
        { prop: 'Thumbnail', token: '--sc-size-file-upload-thumb', light: '48px' },
        { prop: 'Thumbnail ground', token: '--sc-color-file-upload-thumb' },
        { prop: 'Progress fill (running / stopped)', token: '--sc-color-brand-accent / --sc-color-status-warning' },
        { prop: 'Title and file name', token: '--sc-font-text-label-ui-medium' },
        { prop: 'Hint, meta, reason', token: '--sc-font-text-caption' },
        { prop: 'Percent and extension', token: '--sc-font-text-mono-chrome' },
        { prop: 'Done tick', token: '--sc-color-status-success-ink' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Press', token: '--sc-motion-press-scale' },
        { prop: 'Row arrival', token: '--sc-motion-entrance-duration' },
      ]}
      rulesTitle="Four rules for an upload people trust."
      rules={[
        { name: 'Say no before the drop', text: 'A refused type or count shows on the zone while the file is still over it. A file that still slips through joins the list with its reason in a sentence: name, what it is, what the zone takes.' },
        { name: 'Show the bytes, not a spinner', text: 'Percent, bytes of total, time left and speed come from the bytes upload reports. If upload cannot report bytes, it is not ready for this component.' },
        { name: 'Stop in place, keep the file', text: 'A failure never clears the row. It holds its percent, says what happened and offers Retry. Only claim a resume when the backend can resume; otherwise say Retry sends it again.' },
        { name: 'Show the file, not its name', text: 'An image shows its own pixels from the local file, before the server answers. Anything else shows its extension, so a PDF and a ZIP never look alike.' },
      ]}
    />
  );
}

/* ── NEW · Stepper ───────────────────────────────────────── */

function StepperDemo({ defaultValue = 4, min = 0, max = 10, disabled = false }) {
  const [value, setValue] = useState(defaultValue);
  return <Stepper value={value} onChange={setValue} min={min} max={max} label="Quantity" disabled={disabled} />;
}

export function StepperPage() {
  return (
    <ComponentPage
      id="stepper" label="Stepper"
      eyebrow={<>Stepper<Slash />new · Drams #8</>}
      title={<>Minus. Number. Plus. <Em>Nothing else on the control.</Em></>}
      lead={<>A bounded numeric increment/decrement: Drams' Plus Minus Knob as two small keys on a recessed pill, lit from the top left like the Button key. The numeral sits flat in a two-digit mono readout, so the keys never move from 9 to 10, and rolls in from the direction of the step. Holding either key repeats until released.</>}
      statesTitle="Five states per button, one shared readout."
      callouts={[
        { title: 'Bounds disable, they do not just visually gray out', body: '± buttons use native disabled at min/max — computed from value against min/max on every render, never a separate flag a caller has to remember to set.' },
        { title: 'The readout is a spinbutton, not a label', body: 'role="spinbutton" with Up/Down keys lets a keyboard user step the value without ever tabbing to a ± button — the numeral is the control, not just its display.' },
        { title: 'Hold-to-repeat cancels on leave, not just on release', body: 'pointerleave clears the repeat interval the same as pointerup — dragging off the button while holding it down cannot leave a runaway repeat firing in the background.' },
      ]}
      states={[
        { name: 'Default', token: '--sc-color-stepper-key', render: <StepperDemo defaultValue={4} /> },
        { name: 'Hover (hover a key)', token: '--sc-color-stepper-key-hover', render: <StepperDemo defaultValue={5} /> },
        { name: 'Focus (tab to a key)', token: '--sc-color-border-focus', render: <StepperDemo defaultValue={3} /> },
        { name: 'At min (− disabled)', token: '--sc-color-text-disabled', render: <StepperDemo defaultValue={0} min={0} max={10} /> },
        { name: 'Disabled', token: '--sc-color-text-disabled', render: <StepperDemo defaultValue={4} disabled /> },
      ]}
      tokenRows={[
        { prop: 'Pill ground', token: '--sc-color-stepper-track' },
        { prop: 'Pill recess', token: '--sc-shadow-stepper-track', light: 'inset top left' },
        { prop: 'Key face', token: '--sc-color-stepper-key', light: '= surface.raised (Button key)' },
        { prop: 'Key face shade', token: '--sc-color-stepper-key-shade', light: '135deg' },
        { prop: 'Key lift', token: '--sc-shadow-stepper-key', light: '= shadow.control.key' },
        { prop: 'Key hover', token: '--sc-color-stepper-key-hover', light: '= Button hover (teal.600)' },
        { prop: 'Key hover glyph', token: '--sc-color-stepper-key-hover-ink', light: 'white' },
        { prop: 'Key pressed', token: '--sc-color-stepper-key-pressed', light: 'teal.700' },
        { prop: 'Key pressed glyph', token: '--sc-color-stepper-key-pressed-ink', light: 'white' },
        { prop: 'Disabled ink', token: '--sc-color-text-disabled' },
        { prop: 'Focus ring', token: '--sc-color-border-focus' },
        { prop: 'Radius (control)', token: '--sc-radius-pill' },
        { prop: 'Readout focus radius', token: '--sc-radius-control' },
        { prop: 'Glyph size', token: '--sc-size-icon-md' },
        { prop: 'Key → readout gap', token: '--sc-space-component-gap-stepper', light: '8px' },
        { prop: 'Control inset', token: '--sc-space-component-padding-sm' },
        { prop: 'Numeral type', token: '--sc-font-text-mono-body', light: 'mono 16 / regular' },
        { prop: 'Readout roll', token: '--sc-motion-stepper-roll', light: '1 height · stretch 0.45 · 1062ms spring' },
        { prop: 'Hover motion', token: '--sc-motion-hover-duration', light: '200ms' },
        { prop: 'Press motion', token: '--sc-motion-press-duration', light: '160ms · outStrong' },
        { prop: 'Press scale', token: '--sc-motion-press-scale', light: '0.985 key · 0.85 glyph' },
      ]}
      rulesTitle="Four rules for a control that only ever does one thing."
      rules={[
        { name: 'The numeral is always the source of truth', text: 'The readout shows the live value, not a formatted approximation. Whatever value onChange last committed is exactly what is on screen.' },
        { name: 'Never let the control silently clamp past a bound', text: 'Hitting min or max disables that button rather than wrapping or silently refusing the step. A stepper that wraps from max back to min without saying so is a stepper lying about the number.' },
        { name: 'Hold-to-repeat has one speed, not an accelerating one', text: 'The repeat interval is constant (80ms) after the 400ms arm delay. An accelerating repeat is a nicety this control deliberately skipped — predictability over speed.' },
        { name: 'No border, ever', text: 'The control reads as a soft, sunk pill — matching the sunk-surface language used elsewhere (TextField filled state, Card default). A stroke here would put it in the same register as a bordered input, which it is not.' },
      ]}
    />
  );
}

/* ── Working Mark ────────────────────────────────────────── */
export function WorkingMarkPage() {
  return (
    <ComponentPage
      id="working-mark" label="Working Mark"
      eyebrow={<>Working Mark<Slash />a scribble that keeps drawing</>}
      title={<>Something is <Accent>working</Accent> <Em>right now.</Em></>}
      lead={<>A hand-drawn scribble of eleven loops for the one moment a surface needs to say that work is happening and cannot say how long it will take. Each loop spins and pulses on its own phase, neighbours turning opposite ways, while a highlight sweeps round the whole mark faster than the loops turn. Live vector, seamless every 3.2 seconds, and still under reduced motion.</>}
      statesTitle="Working, paused, and reduced motion. Three sizes from the icon scale."
      callouts={[
        { title: 'Spin, pulse, shimmer', body: 'Each loop turns once per 1.6s beat and shrinks to 80% and back. The highlight goes round 2.5 times per beat, mixing the on-accent ink into the teal up to 80%.' },
        { title: 'Seamless by construction', body: 'Spin and pulse repeat every beat, the shimmer every two. Frame 0 and frame 3200ms are identical, so the loop never jumps.' },
        { title: 'The accent means something is acting', body: 'Paused is the same drawing, still, in secondary ink, with no shimmer. Teal appears only while work is actually running.' },
      ]}
      states={[
        { name: 'Working · sm', token: '--sc-color-brand-accent', render: <WorkingMark /> },
        { name: 'Working · md', token: '--sc-size-icon-md', render: <WorkingMark size="md" /> },
        { name: 'Working · lg', token: '--sc-size-icon-lg', render: <WorkingMark size="lg" /> },
        { name: 'Paused', token: '--sc-color-text-secondary', render: <WorkingMark working={false} size="lg" /> },
      ]}
      tokenRows={[
        { prop: 'Working ink', token: '--sc-color-brand-accent' },
        { prop: 'Shimmer highlight', token: '--sc-color-text-on-accent', light: 'mixed 80% into the accent' },
        { prop: 'Paused ink', token: '--sc-color-text-secondary' },
        { prop: 'Size (sm)', token: '--sc-size-icon-sm' },
        { prop: 'Size (md)', token: '--sc-size-icon-md' },
        { prop: 'Size (lg)', token: '--sc-size-icon-lg' },
        { prop: 'Pulse curve', token: '--sc-motion-cut-easing', light: 'in-out · 1600ms beat' },
      ]}
      rulesTitle="Three rules for the one mark that moves on its own."
      rules={[
        { name: 'Only while it is true', text: 'Render it working only when something is running at this moment. A working mark on a stopped task is a lie the component must not tell; pass working={false} or show the resting marker instead.' },
        { name: 'One per item, never a field of them', text: 'It marks the current step of one task. A screen of animating marks is noise; if many things are running, mark each item, not the page.' },
        { name: 'Reduced motion keeps the meaning', text: 'Under prefers-reduced-motion the drawing stays, in accent, at rest. Colour and shape still say working; only the movement goes.' },
      ]}
    />
  );
}
