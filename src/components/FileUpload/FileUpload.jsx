/**
 * FileUpload — NEW · a dropzone and its file list, from designmotionhq's
 * file-upload reel (instagram.com/reel/Df2asmwDvzX, Levi 2026-12-14: "add
 * this component to SCDS"). The reel's four signals, in order:
 *
 *   1. It answers back. A drag over the zone lights it before the drop: an
 *      inset teal ring (border), a halo and glow (glow), and the copy turns to
 *      "Release to upload" (copy). A drag the zone will refuse (a type it does
 *      not take, more files than it takes) tints it in the error fill and says
 *      why, before the drop.
 *   2. Honest progress. No spinner. Each file shows its percent, bytes sent of
 *      bytes total, time left and speed, measured from the bytes the upload
 *      function reports. Time left reads "Working out time left" until there
 *      is a second of data to measure.
 *   3. It never makes them start over. A failed upload stops in place at the
 *      percent it reached, keeps the file, says what happened, and offers
 *      Retry. With `resumable`, Retry passes the bytes already sent back to
 *      `upload` so the backend can pick up there; without it, Retry sends the
 *      file again and says so. The person never picks the file twice.
 *   4. A filename is not feedback. A finished image shows its own pixels; any
 *      other file shows its extension on a ground. "Uploaded just now" under
 *      the name.
 *
 * Files the zone refuses (type, size) never upload: they join the list with
 * the reason in a sentence ("hero.psd is 140 MB. The limit is 100 MB.").
 *
 * API
 *   upload(file, { onProgress(loaded, total), signal, resumeFrom }) → Promise
 *     Sends one file. Report bytes with onProgress; honour `signal` (Cancel
 *     aborts it); `resumeFrom` is the byte count already sent when Retry runs
 *     on a `resumable` zone, else 0. Reject to fail the row; an Error's
 *     message is shown as the reason, so write it for the person.
 *   accept     · the input's accept string ("image/*,.pdf"); also checked on
 *                drag and on drop
 *   maxSize    · bytes; larger files are refused with the limit
 *   maxFiles   · most files the zone takes at once (default: no limit)
 *   multiple   · default true
 *   resumable  · default false; see signal 3
 *   label      · the zone's accessible name and visible title
 *   hint       · the line under the title; default is built from accept
 *                and maxSize ("PNG, PDF · up to 100 MB")
 *   disabled   · aria-disabled: stays focusable and announced, opens nothing
 *   onComplete(file, result) · after a row finishes; result is what upload
 *                resolved with
 *   onRemove(file) · after a row is removed (or a running upload cancelled)
 *   sound      · default true: `select` when files are added
 *   initialItems · docs and tests only: seeds the list with rows in a fixed
 *                state ({ name, size, type, status, loaded, error, previewUrl,
 *                file }). A row seeded with a `file` can Retry for real.
 *   previewDrag  · docs and tests only: 'accept' | 'reject' draws the zone as
 *                if a file were over it
 *
 * Semantics: the zone is a button (Enter / Space open the picker) with the
 * hint as its description; the file input is hidden and out of the tab
 * order. Each row is a list item. Its bar is a progressbar with
 * the file name as its label. One polite live region announces a
 * row starting, every quarter of progress, finishing and failing, so a
 * screen reader hears the same story the eye sees without hearing every byte.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  UploadSimple, X, CheckCircle, WarningCircle, FileText,
} from '@phosphor-icons/react';
import { Icon } from '../Icon/Icon.jsx';
import { Button } from '../Button/Button.jsx';
import { Progress } from '../Progress/Progress.jsx';
import { useUISound } from '../../sound/SoundProvider.jsx';
import styles from './FileUpload.module.css';

/* ── formatting ───────────────────────────────────────────── */

export function formatBytes(n) {
  if (!Number.isFinite(n) || n < 0) return '';
  if (n < 1024) return `${n} B`;
  const units = ['KB', 'MB', 'GB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i += 1; }
  return `${v < 10 ? v.toFixed(1) : Math.round(v)} ${units[i]}`;
}

export function formatDuration(s) {
  if (!Number.isFinite(s) || s < 0) return '';
  if (s < 1) return 'under a second';
  if (s < 60) return `${Math.ceil(s)} s`;
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return r ? `${m} min ${r} s` : `${m} min`;
}

const extensionOf = (name) => {
  const m = /\.([a-z0-9]{1,5})$/i.exec(name || '');
  return m ? m[1].toUpperCase() : 'FILE';
};

/* "a PDF", "an EXE", "an SVG": an extension is read out letter by letter, so
   the article follows the first letter's spoken name, not its spelling. */
const articleFor = (ext) => (/^(?!FILE$)[AEFHILMNORSX]/.test(ext) ? 'an' : 'a');

/* accept string → readable list for the default hint: "image/*,.pdf" → "Images, PDF" */
function describeAccept(accept) {
  if (!accept) return '';
  return accept.split(',').map((s) => s.trim()).filter(Boolean).map((a) => {
    if (a.endsWith('/*')) {
      const kind = a.slice(0, -2);
      return { image: 'Images', video: 'Video', audio: 'Audio', text: 'Text' }[kind] || kind;
    }
    if (a.startsWith('.')) return a.slice(1).toUpperCase();
    const sub = a.split('/')[1] || a;
    return sub.toUpperCase();
  }).join(', ');
}

/* MIME types for the extensions an accept string names most often. During a
   drag the browser gives the type and not the name, so an extension entry is
   checked by its type. An extension missing here passes the drag and is
   checked by name on drop. */
const EXT_TYPES = {
  '.pdf': ['application/pdf'],
  '.png': ['image/png'],
  '.jpg': ['image/jpeg'],
  '.jpeg': ['image/jpeg'],
  '.gif': ['image/gif'],
  '.webp': ['image/webp'],
  '.svg': ['image/svg+xml'],
  '.heic': ['image/heic'],
  '.mp4': ['video/mp4'],
  '.mov': ['video/quicktime'],
  '.zip': ['application/zip', 'application/x-zip-compressed'],
  '.csv': ['text/csv'],
  '.txt': ['text/plain'],
  '.doc': ['application/msword'],
  '.docx': ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  '.xlsx': ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
  '.pptx': ['application/vnd.openxmlformats-officedocument.presentationml.presentation'],
};

/* Does a type / name pass the accept string? Name is empty mid-drag. */
export function accepts(accept, type, name = '') {
  if (!accept) return true;
  const t = (type || '').toLowerCase();
  const n = name.toLowerCase();
  return accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean).some((a) => {
    if (a.startsWith('.')) {
      if (n) return n.endsWith(a);
      const known = EXT_TYPES[a];
      return known ? known.includes(t) : true;
    }
    if (a.endsWith('/*')) return t.startsWith(a.slice(0, -1));
    return t === a;
  });
}

/* ── speed and time left ──────────────────────────────────────
   Speed is the bytes moved over the last few seconds, not since the start,
   so a stall shows as a stall. Time left waits for one second of samples. */
const WINDOW_MS = 3000;
const MIN_SAMPLE_MS = 1000;

function measure(samples, loaded, total) {
  if (samples.length < 2) return { speed: null, eta: null };
  const first = samples[0];
  const last = samples[samples.length - 1];
  const dt = last.t - first.t;
  if (dt < MIN_SAMPLE_MS) return { speed: null, eta: null };
  const speed = ((last.loaded - first.loaded) / dt) * 1000;
  if (speed <= 0) return { speed: 0, eta: null };
  return { speed, eta: Math.max(0, (total - loaded) / speed) };
}

/* ── component ────────────────────────────────────────────── */

let nextId = 0;
const rowId = () => `fu-${(nextId += 1)}`;

export function FileUpload({
  upload,
  accept = '',
  maxSize,
  maxFiles,
  multiple = true,
  resumable = false,
  label = 'Upload files',
  hint,
  disabled = false,
  onComplete,
  onRemove,
  sound = true,
  initialItems,
  previewDrag,
  className = '',
}) {
  const inputRef = useRef(null);
  const zoneRef = useRef(null);
  const hintId = useId();
  const runtime = useRef(new Map()); // id → { file, controller, samples, quarter, previewUrl }
  const [items, setItems] = useState(() => (initialItems || []).map(({ file, ...it }) => {
    const id = rowId();
    if (file) runtime.current.set(id, { file });
    return { id, ...it };
  }));
  const [drag, setDrag] = useState(null); // null | { ok, reason, count }
  const [announcement, setAnnouncement] = useState('');
  const dragDepth = useRef(0);
  const playSelect = useUISound('select', sound);

  const zoneDrag = previewDrag
    ? { ok: previewDrag !== 'reject', reason: previewDrag === 'reject' ? 'Only images and PDFs' : '', count: 1 }
    : drag;

  const hintText = useMemo(() => {
    if (hint) return hint;
    const parts = [describeAccept(accept), maxSize ? `up to ${formatBytes(maxSize)}` : ''].filter(Boolean);
    return parts.join(' · ');
  }, [hint, accept, maxSize]);

  const patch = useCallback((id, next) => {
    setItems((list) => list.map((it) => (it.id === id ? { ...it, ...next } : it)));
  }, []);

  const announce = useCallback((text) => {
    // Re-announce identical text: clear, then set on the next frame.
    setAnnouncement('');
    requestAnimationFrame(() => setAnnouncement(text));
  }, []);

  /* Revoke preview URLs on unmount. */
  useEffect(() => () => {
    runtime.current.forEach((r) => { r.controller?.abort(); if (r.previewUrl) URL.revokeObjectURL(r.previewUrl); });
  }, []);

  const run = useCallback(async (id, resumeFrom = 0) => {
    const r = runtime.current.get(id);
    if (!r || !upload) return;
    const controller = new AbortController();
    r.controller = controller;
    r.samples = [{ t: performance.now(), loaded: resumeFrom }];
    r.quarter = Math.floor(((resumeFrom / (r.file.size || 1)) * 100) / 25);
    const resumedAt = resumeFrom > 0 ? Math.floor((resumeFrom / (r.file.size || 1)) * 100) : null;
    patch(id, { status: 'uploading', error: null, loaded: resumeFrom, speed: null, eta: null, resumedAt });
    announce(`${r.file.name}: uploading${resumeFrom ? `, resuming at ${Math.floor((resumeFrom / r.file.size) * 100)}%` : ''}.`);

    const onProgress = (loaded, total = r.file.size) => {
      if (controller.signal.aborted) return;
      const now = performance.now();
      r.samples.push({ t: now, loaded });
      while (r.samples.length > 2 && now - r.samples[0].t > WINDOW_MS) r.samples.shift();
      const { speed, eta } = measure(r.samples, loaded, total);
      const pct = total ? (loaded / total) * 100 : 0;
      const q = Math.floor(pct / 25);
      if (q > r.quarter && q < 4) {
        r.quarter = q;
        announce(`${r.file.name}: ${q * 25}%.`);
      }
      patch(id, { loaded, speed, eta });
    };

    try {
      const result = await upload(r.file, { onProgress, signal: controller.signal, resumeFrom });
      if (controller.signal.aborted) return;
      patch(id, { status: 'done', loaded: r.file.size, finishedAt: Date.now() });
      announce(`${r.file.name}: uploaded.`);
      onComplete?.(r.file, result);
    } catch (err) {
      if (controller.signal.aborted) return;
      const reason = (err && err.message) || 'The upload stopped.';
      patch(id, { status: 'failed', error: reason, speed: null, eta: null });
      announce(`${r.file.name}: stopped. ${reason}`);
    }
  }, [upload, patch, announce, onComplete]);

  const check = useCallback((file) => {
    if (!accepts(accept, file.type, file.name)) {
      const what = describeAccept(accept);
      return `${file.name} is ${articleFor(extensionOf(file.name))} ${extensionOf(file.name)} file. This takes ${what}.`;
    }
    if (maxSize && file.size > maxSize) {
      return `${file.name} is ${formatBytes(file.size)}. The limit is ${formatBytes(maxSize)}.`;
    }
    if (file.size === 0) return `${file.name} is empty.`;
    return null;
  }, [accept, maxSize]);

  const add = useCallback((fileList) => {
    if (disabled) return;
    let files = Array.from(fileList || []);
    if (!files.length) return;
    if (!multiple) files = files.slice(0, 1);
    const room = maxFiles ? Math.max(0, maxFiles - items.filter((it) => it.status !== 'refused').length) : Infinity;
    const rows = files.map((file, i) => {
      const id = rowId();
      const refusal = i >= room ? `${file.name} was not added. This takes ${maxFiles} file${maxFiles === 1 ? '' : 's'} at most.` : check(file);
      const previewUrl = !refusal && /^image\//.test(file.type) ? URL.createObjectURL(file) : null;
      runtime.current.set(id, { file, previewUrl });
      return {
        id, name: file.name, size: file.size, type: file.type, previewUrl,
        status: refusal ? 'refused' : 'queued', error: refusal, loaded: 0,
      };
    });
    playSelect();
    setItems((list) => (multiple ? [...list, ...rows] : rows));
    rows.forEach((row) => { if (row.status === 'queued') run(row.id); });
    const refused = rows.filter((r) => r.status === 'refused');
    if (refused.length) announce(refused.map((r) => r.error).join(' '));
  }, [disabled, multiple, maxFiles, items, check, playSelect, run, announce]);

  const remove = useCallback((id) => {
    const r = runtime.current.get(id);
    r?.controller?.abort();
    if (r?.previewUrl) URL.revokeObjectURL(r.previewUrl);
    runtime.current.delete(id);
    setItems((list) => list.filter((it) => it.id !== id));
    // The row and its key unmount; focus returns to the zone, not to <body>.
    requestAnimationFrame(() => zoneRef.current?.focus());
    if (r?.file) {
      onRemove?.(r.file);
      announce(`${r.file.name}: removed.`);
    }
  }, [onRemove, announce]);

  const retry = useCallback((id) => {
    const item = items.find((it) => it.id === id);
    run(id, resumable && item ? item.loaded : 0);
  }, [items, resumable, run]);

  /* ── drag ─────────────────────────────────────────────────── */

  const readDrag = (e) => {
    const list = Array.from(e.dataTransfer?.items || []).filter((it) => it.kind === 'file');
    if (!list.length) return null;
    if (!multiple && list.length > 1) return { ok: false, reason: 'One file at a time', count: list.length };
    if (maxFiles && list.length > maxFiles) return { ok: false, reason: `${maxFiles} files at most`, count: list.length };
    const bad = list.find((it) => it.type && !accepts(accept, it.type));
    if (bad) return { ok: false, reason: `This takes ${describeAccept(accept)}`, count: list.length };
    return { ok: true, reason: '', count: list.length };
  };

  const onDragEnter = (e) => {
    if (disabled) return;
    e.preventDefault();
    dragDepth.current += 1;
    const d = readDrag(e);
    if (d) setDrag(d);
  };
  const onDragOver = (e) => {
    if (disabled) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = drag && !drag.ok ? 'none' : 'copy';
  };
  const onDragLeave = () => {
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setDrag(null);
  };
  const onDrop = (e) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDrag(null);
    // A refused drag still lands: each refused file joins the list with its
    // reason, so the person reads why instead of watching nothing happen.
    if (!disabled) add(e.dataTransfer?.files);
  };

  const open = () => { if (!disabled) inputRef.current?.click(); };

  const zoneState = disabled ? 'disabled' : zoneDrag ? (zoneDrag.ok ? 'drag' : 'reject') : 'idle';

  return (
    <div className={`${styles.root} ${className}`}>
      <button
        ref={zoneRef}
        type="button"
        className={styles.zone}
        data-state={zoneState}
        aria-disabled={disabled || undefined}
        aria-describedby={hintText ? hintId : undefined}
        onClick={open}
        onDragEnter={onDragEnter}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <span className={styles.glyph} aria-hidden="true">
          <Icon glyph={zoneState === 'reject' ? WarningCircle : UploadSimple} weight="bold" size="md" />
        </span>
        <span className={styles.title}>
          {zoneState === 'drag' && (zoneDrag.count > 1 ? `Release to upload ${zoneDrag.count} files` : 'Release to upload')}
          {zoneState === 'reject' && `Can’t take ${zoneDrag.count > 1 ? 'these' : 'this'}`}
          {(zoneState === 'idle' || zoneState === 'disabled') && (
            <>
              <span className={styles.fine}>{label}<span className={styles.titleSub}>: drop here or browse</span></span>
              <span className={styles.coarse}>{label}</span>
            </>
          )}
        </span>
        {(hintText || zoneState === 'reject') && (
          <span id={hintId} className={styles.hint}>
            {zoneState === 'reject' ? zoneDrag.reason : hintText}
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        className={styles.input}
        accept={accept || undefined}
        multiple={multiple}
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => { add(e.target.files); e.target.value = ''; }}
      />

      {items.length > 0 && (
        <ul className={styles.list} aria-label="Files">
          {items.map((it) => (
            <FileRow
              key={it.id}
              item={it}
              resumable={resumable}
              onRemove={() => remove(it.id)}
              onRetry={() => retry(it.id)}
            />
          ))}
        </ul>
      )}

      <p className={styles.live} aria-live="polite" aria-atomic="true">{announcement}</p>
    </div>
  );
}

/* ── one row ──────────────────────────────────────────────── */

function FileRow({ item, resumable, onRemove, onRetry }) {
  const { name, size, status, loaded = 0, speed, eta, error, previewUrl, resumedAt } = item;
  const removeRef = useRef(null);
  const pct = size ? Math.min(100, Math.floor((loaded / size) * 100)) : 0;
  const busy = status === 'uploading' || status === 'queued';
  // A file that says image/* but will not decode shows its type, not a broken image.
  const [unreadable, setUnreadable] = useState(false);
  const img = previewUrl && status !== 'refused' && !unreadable;

  let meta;
  if (busy) {
    const parts = [`${formatBytes(loaded)} of ${formatBytes(size)}`];
    if (eta != null) parts.push(`${formatDuration(eta)} left`);
    else if (speed === 0) parts.push('Waiting for the connection');
    else parts.push(resumedAt != null ? `Resumed at ${resumedAt}%` : 'Working out time left');
    if (speed) parts.push(`${formatBytes(speed)}/s`);
    meta = parts.join(' · ');
  } else if (status === 'done') {
    meta = `${formatBytes(size)} · Uploaded just now`;
  } else if (status === 'failed') {
    meta = `Stopped at ${pct}% · ${resumable ? 'Retry picks up from here' : 'Retry sends it again'}. The file is kept.`;
  } else if (status === 'refused') {
    meta = formatBytes(size);
  }

  return (
    <li className={styles.row} data-status={status}>
      <span className={styles.thumb} aria-hidden="true">
        {img ? <img src={previewUrl} alt="" className={styles.thumbImg} onError={() => setUnreadable(true)} /> : (
          <span className={styles.thumbType}>
            {status === 'refused' ? <Icon glyph={WarningCircle} weight="bold" size="sm" /> : <Icon glyph={FileText} size="sm" />}
            <span className={styles.ext}>{extensionOf(name)}</span>
          </span>
        )}
      </span>

      <span className={styles.body}>
        <span className={styles.head}>
          <span className={styles.name} title={name}>{name}</span>
          {busy && <span className={styles.pct} aria-hidden="true">{pct}%</span>}
          {status === 'done' && <span className={styles.ok}><Icon glyph={CheckCircle} weight="fill" size="sm" label="Uploaded" /></span>}
        </span>
        {(busy || status === 'failed') && (
          <Progress
            value={pct / 100}
            label={`${name} upload`}
            tone={status === 'failed' ? 'warning' : 'accent'}
            className={styles.bar}
          />
        )}
        {error && <span className={styles.error}>{error}</span>}
        <span className={styles.meta}>{meta}</span>
      </span>

      <span className={styles.actions}>
        {status === 'failed' && (
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Retry ${name}`}
            onClick={() => {
              onRetry();
              // Retry unmounts itself; hand focus to the row's Cancel key (raf-focus-on-remount).
              requestAnimationFrame(() => removeRef.current?.focus());
            }}
          >
            Retry
          </Button>
        )}
        <button
          ref={removeRef}
          type="button"
          className={styles.remove}
          onClick={onRemove}
          aria-label={`${busy ? 'Cancel' : 'Remove'} ${name}`}
        >
          <Icon glyph={X} weight="bold" size="sm" />
        </button>
      </span>
    </li>
  );
}
