#!/usr/bin/env python3
"""
extend-uncut-sans.py: draws the Black weight that Uncut Sans does not ship.

  pip install fonttools brotli
  python3 -I scripts/extend-uncut-sans.py          # writes src/fonts/UncutSans-Extended.woff2
  python3 -I scripts/extend-uncut-sans.py --check  # proves 300 to 700 did not move

Uncut Sans stops at Bold (700). Its drawing between Regular and Bold is one
straight line per point, so the same line carried on past Bold gives heavier
letters. Weight 900 sits where the stem of the l equals Neue Haas Grotesk
Black's (38.8 against 38.8 px at 200px), the headline weight it replaces: that is
590 units past Regular where Bold is 300. Every weight from 300 to 700 keeps its
own outlines. The SIL Open Font License allows a modified version; the internal
name says it is one.
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.varLib.builder import VarData_calculateNumShorts as pack

FONTS = Path(__file__).resolve().parent.parent / 'src' / 'fonts'
SRC, DST = FONTS / 'UncutSans-Variable.woff2', FONTS / 'UncutSans-Extended.woff2'
REGULAR, BOLD, BLACK = 400, 700, 900
REACH = 590  # where Black sits on the Regular to Bold line, Bold being 300
K = REACH / (BOLD - REGULAR)


def build():
    f = TTFont(SRC, recalcTimestamp=False)
    axes = f['fvar'].axes
    wi = [a.axisTag for a in axes].index('wght')
    assert (axes[wi].defaultValue, axes[wi].maxValue) == (REGULAR, BOLD)
    for tuples in f['gvar'].variations.values():
        for t in tuples:
            w = t.axes.get('wght')
            if w and w[1] > 0:
                assert tuple(w) == (0, 1, 1)
                t.coordinates = [c and (round(c[0] * K), round(c[1] * K)) for c in t.coordinates]
    store = f['GDEF'].table.VarStore  # kerning
    heavier = [r.VarRegionAxis[wi].PeakCoord > 0 for r in store.VarRegionList.Region]
    for d in store.VarData:
        d.Item = [[round(v * K) if heavier[i] else v for v, i in zip(row, d.VarRegionIndex)] for row in d.Item]
        pack(d)
    axes[wi].maxValue = BLACK
    # Bold stays at 700: the axis runs Regular to Bold, then Bold to Black.
    f['avar'].segments['wght'] = {-1.0: -1.0, 0.0: 0.0, (BOLD - REGULAR) / (BLACK - REGULAR): (BOLD - REGULAR) / REACH, 1.0: 1.0}
    for rec in f['name'].names:
        if rec.nameID in (1, 3, 4, 16):
            rec.string = rec.toUnicode() + ' SCDS'
        elif rec.nameID == 6:
            rec.string = rec.toUnicode() + '-SCDS'
    f.flavor = 'woff2'
    f.save(DST)


def check():
    a, b = TTFont(SRC), TTFont(DST)
    worst = 0
    for w in (300, 350, 400, 500, 600, 700):
        ga, gb = a.getGlyphSet(location={'wght': w}), b.getGlyphSet(location={'wght': w})
        for name in a.getGlyphOrder():
            worst = max(worst, abs(ga[name].width - gb[name].width))
            pa, pb = DecomposingRecordingPen(ga), DecomposingRecordingPen(gb)
            ga[name].draw(pa); gb[name].draw(pb)
            for (oa, xa), (ob, xb) in zip(pa.value, pb.value, strict=True):
                assert oa == ob, name
                for p, q in zip(xa, xb):
                    if p and q:
                        worst = max(worst, abs(p[0] - q[0]), abs(p[1] - q[1]))
    print(f'300 to 700: largest move {worst:.2f} of {a["head"].unitsPerEm} units')
    assert worst < 1.5, 'an existing weight moved'


if '--check' not in sys.argv:
    build()
check()
