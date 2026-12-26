// ============================================================
// DOMINUS DIXIT — in nocte (a draft)
// Christmas, the Mass in the night · F · the first panel of three
// 60 BPM · 65 bars · ~4:20, then it loops
// For Strudel (https://strudel.cc): paste, press play (Ctrl+Enter).
// Dedicated to the public domain (CC0 1.0).
//
// Dum medium silentium tenerent omnia, et nox in suo cursu medium
// iter perageret: omnipotens sermo tuus, Domine, a regalibus sedibus
// venit.
//   For while all things were in quiet silence, and that night was in
//   the midst of her swift course, Thine Almighty word leaped down
//   from heaven out of thy royal throne. (Wisdom 18:14-15)
//
// Dominus dixit ad me: Filius meus es tu, ego hodie genui te.
//   The LORD hath said unto me, Thou art my Son; this day have I
//   begotten thee. (Psalm 2:7)
//
// In splendoribus sanctorum, ex utero ante luciferum genui te.
//   In the brightness of the saints: from the womb before the day
//   star I begot thee. (Psalm 109:3, Douay)
//
// Aperiatur terra, et germinet Salvatorem.
//   Let the earth open, and let them bring forth salvation.
//   (Isaiah 45:8)
//
// Hodie Christus natus est.
//   This day Christ was born. (William Byrd's English, 1611)
//
// Es ist ein Ros entsprungen aus einer Wurzel zart, wie uns die Alten
// sungen, von Jesse ist die Art, und hat ein Blümlein bracht mitten
// im kalten Winter wohl zu der halben Nacht.
//   A spotless Rose is blowing, Sprung from a tender root, Of ancient
//   seers' foreshowing, Of Jesse promised fruit; Its fairest bud
//   unfolds to light Amid the cold, cold winter, And in the dark
//   midnight. (Catherine Winkworth, 1869)
//
// Et in terra pax.
//   And on earth peace. (Luke 2:14)
//
// THE THREE. Christmas has three Masses, in the night, at dawn and in
// the day, and this is the first of three tracks. The family's keys
// have climbed by fifths from the cloud's G to Rorate's A sharp. Three
// more fifths are F, C and G: the night, the dawn, and the day, which
// comes home. The tempos climb by fifths as well: 60, 90 and 135.
// The Magnificat antiphon of the day's second Vespers, "Hodie Christus
// natus est", says "hodie" four times. Its first clause is sung here;
// the second belongs to the dawn; the rest, and the whole, to the day.
//
// THE WORDS, TAPPED. The household's telegraph: a dot one step, a dash
// three, one between signs, three between letters, seven after the
// word; sixteen steps to the bar.
//   NOX     40 steps    two and a half bars
//   LUX     40 steps    the same
//   PAX     40 steps    the same
//   HODIE   48 steps    three bars: the length of "Hodie Christus
//                       natus est" as it is sung
// "The darkness and the light are both alike to thee" (Psalm 139:12).
//
// THE PARENT. From "Rorate", the Fourth Sunday of Advent: the second
// half of its introit, which is answered here. The quoted line keeps a
// short hash of the parent's original (sha256, first 12 hex):
//   rorate.strudel.js   APERIATUR   942c2ce01b06
// From "Rorate" it also takes the two hearts.
// Each chant is sung with its final on F: those written on D a minor
// third up, on G a tone down, and the communion, written on F, where it
// is written. "Hodie Christus natus est" is sung where it is written
// as well: its first clause lies on F, A and B flat, the night's own
// chord, with the major third.
//
// THE CAROL. "Es ist ein Ros entsprungen", the four parts of Michael
// Praetorius (Musae Sioniae VI, Wolfenbüttel 1609, no. 53), one verse,
// in F, as they are written. From the Mutopia Project's edition by
// Thomas Scharkowski, dedicated to the public domain (CC0 1.0). It
// comes after the birth, quietly: the parts on the reeds, the tune on
// the one voice. While it is sung the strings are still, and its own
// bass is the ground.
//
// THE SOURCES, from GregoBase: "Dum medium silentium" (Liber
// antiphonarius, 1960; mode VIII); the introit "Dominus dixit" and the
// communion "In splendoribus" of the Mass in the night (Graduale
// Romanum, 1961; modes II and VI); "Hodie Christus natus est" (Liber
// Usualis, 1961; mode I). On an eighth-note grid: a syllable on one
// note is two eighths, the notes of a neume one each.
//
// TIMELINE (bar / time):
//   SILENTIUM          1  0:00  Dum medium silentium tenerent omnia
//                      8  0:28  et nox in suo cursu: NOX, twice
//                     13  0:48  omnipotens sermo tuus, Domine
//   DOMINUS DIXIT     20  1:16  Dominus dixit ad me: Filius meus es tu
//                     26  1:40  ego hodie genui te: HODIE
//                     30  1:56  NOX and LUX, together
//   ANTE LUCIFERUM    33  2:08  In splendoribus sanctorum
//                     36  2:20  ex utero: a second heart
//                     38  2:28  ante luciferum genui te
//   NATUS EST         45  2:56  aperiatur terra, et germinet Salvatorem
//                     51  3:20  Hodie Christus natus est: HODIE
//                     54  3:32  Es ist ein Ros entsprungen
//                     58  3:48  PAX, twice
//                     63  4:08  LUX
// Nothing is said. There is no floor.
// ============================================================

setcpm(60/4) // one cycle = one bar, four seconds

// ============================================================
// ORBITS: 3 the single voice · 4 the choir and reeds · 5 the strings ·
//         6 the telegraph, the bells and the stars · 7 the hearts
// ============================================================

// ---------------- ROOTS

// ROOT 1. THE NOTES. Every chant is sung with its final on F.
// parents: none
const ON_D = 3      // finals on D: the introit and Rorate's line
const ON_G = -2     // on G: "Dum medium silentium"
const ON_F = 0      // on F: the communion; and the clause of "Hodie", which lies on F
// how many units a line holds
const units = (line) => line.split(' ').reduce((k, t) => k + (t.includes('@') ? +t.split('@')[1] : 1), 0)
// a chant, eight eighths to the bar
const sing = (line, t) => note(mini(line)).slow(units(line) / 8).transpose(t)

// ROOT 2. THE TELEGRAPH: the household's, as in its parents.
// parents: none (it is the household's)
const CODE = { A: '.-', D: '-..', E: '.', H: '....', I: '..', L: '.-..', N: '-.', O: '---', P: '.--.', U: '..-', X: '-..-' }
const morse = (text) => text.split(' ').map((word) =>
  word.split('').map((ch) =>
    CODE[ch].split('').map((sign) => (sign === '.' ? 'x' : 'x@3')).join(' ~ ')
  ).join(' ~@3 ')
).join(' ~@7 ') + ' ~@7'
const NOX = morse('NOX')       // 40 steps
const LUX = morse('LUX')       // 40
const PAX = morse('PAX')       // 40
const HODIE = morse('HODIE')   // 48
// a word as a rhythm, sixteen steps to the bar; once(.) says it one time in three bars
const spell = (talea) => mini(talea).slow(units(talea) / 16)
const once = (talea) => talea + ' ~@' + (48 - units(talea))
const tap = (talea, n, g) => note(n).struct(spell(talea)).s('sine').attack(.008).release(.08)
  .gain(g).room(.7).roomsize(6).orbit(6)
const nox = (talea = NOX) => tap(talea, 'f2', .34).lpf(400)
const lux = (talea = LUX) => tap(talea, 'c6', .07).pan(.62)
const pax = (talea = PAX) => tap(talea, 'a5', .08).pan(.38)
const hodie = () => tap(HODIE, 'f5', .08)

// ---------------- THE PARENT
// from rorate.strudel.js: "aperiatur terra, et germinet Salvatorem",
// the second half of its introit, quoted as written (sha256
// 942c2ce01b06). Six bars.
const APERIATUR = 'f3@2 g3@2 a3@2 a3 b3 c4 g3@2 f3 g3 f3 d3 d3@3 ~@6 d3 f3 e3 f3 g3 g3@2 f3 g3 f3 d3 d3 e3 f3 c3 e3 d3 d3 e3 d3 d3@3 ~'

// ---------------- THE CHANTS
// "Dum medium silentium tenerent omnia" (five bars); "et nox in suo
// cursu medium iter perageret" (five); "omnipotens sermo tuus, Domine, a
// regalibus sedibus venit" (seven). Mode VIII.
const SILENTIUM = [
  'g3 d3 f3 g3 a3 g3@2 g3@2 g3@2 g3 a3 g3@2 g3@2 g3@2 g3@2 e3 g3 f3 g3 a3 f3 e3 d3 d3 e3 f3@2 ~@7',
  'g3 d3 f3 g3 g3@2 a3@2 g3@2 a3@2 g3@2 a3@2 g3@2 f3@2 a3 c4 b3 c4 b3@2 g3@2 g3@2 g3@3 ~@7',
  'g3@2 g3@2 e3 f3 d3 c3 d3 f3@2 g3@2 a3@2 g3@2 f3@2 g3 a3 a3@3 g3@2 e3 g3 f3 g3 a3 f3 e3 d3@2 g3@2 a3@2 c4@2 a3 g3 f3@2 g3 a3 a3@2 g3@2 g3@3 ~@2',
]
// The introit, mode II: "Dominus dixit ad me: Filius meus es tu" (six
// bars); "ego hodie genui te" (four).
const DIXIT = [
  'd3 f3 g3 f3 f3 f3 f3 d3@2 d3 f3 f3 d3 f3 f3 c3 e3 d3@3 ~@4 d3 e3 d3 d3 c3 d3@2 f3 e3 f3 g3 d3 e3 d3 c3 c3@3 ~@6',
  'd3 f3 g3 f3 f3 f3 f3 d3 f3 f3 f3 d3 c3 c3@2 d3 e3 c3 f3 f3 g3 f3 e3 f3 d3@3 ~@5',
]
// The communion, mode VI: "In splendoribus sanctorum, ex utero ante
// luciferum genui te". Nine bars.
const SPLENDORIBUS = 'f3@2 d3@2 f3 f3 d3@2 f3 f3 g3 f3 f3 g3 f3 f3@3 ~@6 f3@2 f3 g3 a3 a3 g3 g3 f3 g3 f3 d3@2 ~@3 f3 f3 g3 f3@2 a3 g3 a3 f3 a3 c4 g3@2 f3 g3 f3 d3 d3 f3 g3 a3 f3 f3 f3 g3 f3 f3@3 ~@3'
// The Magnificat antiphon of second Vespers, mode I, its first clause:
// "Hodie Christus natus est". Three bars, where it is written.
const HODIE_NATUS = 'f3@2 g3 a3 a3@2 a3 g3 a3 bb3 a3@2 g3@2 f3 a3 a3@3 ~@5'

// ---------------- THE CAROL (Praetorius, 1609; Mutopia Project, CC0 1.0)
// "Es ist ein Ros entsprungen": cantus, altus, tenor, bassus. Sixteen
// steps to the bar, an eighth of the carol to a step: nine bars.
const ROS = [
  'c5@4 c5@2 c5@2 d5@2 c5@2 c5@4 a4@4 a#4@4 a4@2 g4@4 f4@4 e4@2 f4@4 c5@4 c5@2 c5@2 d5@2 c5@2 c5@4 a4@4 a#4@4 a4@2 g4@4 f4@4 e4@2 f4@4 ~@2 a4@2 g4@2 e4@2 f4@2 d4@2 c4@4 ~@2 c5@2 c5@2 c5@2 d5@2 c5@2 c5@4 a4@4 a#4@4 a4@2 g4@4 f4@4 e4@2 f4@8 ~@4',
  'a4@4 a4@2 f4@2 f4@2 f4@2 e4@4 d4@4 d4@4 c4@2 c4@2 d4@3 a3 c4@2 c4@2 c4@4 a4@4 a4@2 f4@2 f4@2 f4@2 e4@4 d4@4 d4@4 c4@2 c4@2 d4@3 a3 c4@2 c4@2 c4@4 ~@2 f4@2 d4@2 c4@2 c4@2 b3@2 c4 d4 e4@2 ~@2 e4@2 g4@2 f4@2 f4@2 f4@2 e4@4 d4@4 d4@4 f4@2 d4@2 e4@2 f4@2 g4@2 c4@2 c4@8 ~@4',
  'c4@4 c4@2 a3@2 a#3@2 a3@2 g3@4 f3@4 f3@4 a3@2 c4@2 a#3@2 a3@4 g3@2 a3@4 c4@4 c4@2 a3@2 a#3@2 a3@2 g3@4 f3@4 f3@4 a3@2 c4@2 a#3@2 a3@4 g3@2 a3@4 ~@2 c4@2 a#3@2 a3@2 a3@2 g3@2 g3@4 ~@2 g3@2 g3@2 a3@2 a#3@2 a3@2 g3@4 f#3@4 g3@4 c4@2 a#3@2 a3@4 g3@4 a3@8 ~@4',
  'f3@4 f3@2 f3@2 a#3@2 f3@2 c3@4 d3@4 a#2@4 f3@2 e3@2 d3@4 c3@4 f2@4 f3@4 f3@2 f3@2 a#3@2 f3@2 c3@4 d3@4 a#2@4 f3@2 e3@2 d3@4 c3@4 f2@4 ~@2 f3@2 g3@2 a3@2 f3@2 g3@2 c3@4 ~@2 c3@2 e3@2 f3@2 a#2@2 f3@2 c3@4 d3@4 g2@4 a2@2 a#2@2 c3@4 c3@4 f2@8 ~@4',
]
const ros = (i, t = 0) => note(mini(ROS[i])).slow(units(ROS[i]) / 16).transpose(t)

// ---------------- THE INSTRUMENTS
// parents: none
const cantor = (p, g = .4) => p.s('gm_voice_oohs').attack(.06).release(.9).gain(g).room(.8).roomsize(8).orbit(3)
const choir = (p, g = .26) => p.s('gm_choir_aahs').attack(.08).release(.9).gain(g).room(.8).roomsize(8).orbit(4)
const reeds = (p, g = .08) => p.s('gm_church_organ').lpf(1000).attack(.08).release(.9).gain(g).room(.7).orbit(4)
const bells = (p, g = .12) => p.s('gm_tubular_bells').gain(g).room(.9).roomsize(9).orbit(6)
// the ground: the final, very low; with(.) its fifth; and the major third, which waits for the birth
const ground = (g = 1) => note('[f1,f2]').s('gm_string_ensemble_1').attack(2).release(4).lpf(700)
  .gain(.1).velocity(g).room(.7).orbit(5)
const fifth = (g = 1) => note('[c3,f3]').s('gm_string_ensemble_1').attack(2).release(4).lpf(1200)
  .gain(.06 * g).room(.7).orbit(5)
const third = (g = 1) => note('[a3,c4]').s('gm_string_ensemble_1').attack(2.5).release(4).lpf(1800)
  .gain(.05).velocity(g).room(.8).orbit(5)
// the stars
const stars = (g = 1) => note('<f6 c7 a6 g6 c6 d7 a5 f7 g5 c7>*8').s('gm_celesta').degradeBy(.8)
  .gain(.11 * g).room(.9).roomsize(8).delay(.4).delaytime(.75).delayfeedback(.5)
  .pan(sine.fast(1.3).range(.2, .8)).orbit(6)

// ---------------- THE HEARTS, from "Rorate" (and its parents)
// The mother's: fifty to the minute; lub, and dub three tenths of a
// second after. The child's: three to each of hers. born(.) is the same
// heart, outside her, to one side.
// parents: Rorate
const MOTHER = 50 * 4 / 60 // beats to the bar
const mother = (g = 1) => stack(
  s('bd').bank('RolandTR808').end(.3).lpf(140).gain(.6 * g).fast(MOTHER),
  s('bd').bank('RolandTR808').end(.25).speed(1.25).lpf(190).gain(.34 * g).fast(MOTHER).late(.075),
).pan(.42).orbit(7)
const child = (g = 1) => s('bd').bank('RolandTR808').end(.1).speed(2.2).hpf(110).lpf(650)
  .gain(.15 * g).fast(3 * MOTHER).pan(.42).orbit(7)
const born = (g = 1) => s('bd').bank('RolandTR808').end(.12).speed(2.2).hpf(110).lpf(1100)
  .gain(.24 * g).fast(3 * MOTHER).pan(.66).room(.3).orbit(7)

// ============================================================
// THE SECTIONS
// ============================================================

// I. SILENTIUM (19 bars). Two bars of almost nothing: the final, very
// low, coming up. Then one voice, "Dum medium silentium". Under "et
// nox in suo cursu", five bars, NOX is tapped twice, low.
// parents: THE CHANTS, THE TELEGRAPH
const secSILENTIUM = stack(
  ground(saw.slow(19).range(.15, 1)),
  arrange([2, silence], [5, cantor(sing(SILENTIUM[0], ON_G))], [5, cantor(sing(SILENTIUM[1], ON_G))],
    [7, cantor(sing(SILENTIUM[2], ON_G))]),
  arrange([7, silence], [5, nox()], [7, silence]),
)

// II. DOMINUS DIXIT (13 bars). The introit, on the one voice, low, with
// the reeds under it and the fifth over the ground. At "ego hodie genui
// te" HODIE is tapped, three bars. Then NOX and LUX together: both
// alike.
// parents: THE CHANTS, THE TELEGRAPH
const secDIXIT = stack(
  ground(), fifth(),
  arrange([6, stack(cantor(sing(DIXIT[0], ON_D)), reeds(sing(DIXIT[0], ON_D - 12)))],
    [4, stack(cantor(sing(DIXIT[1], ON_D)), reeds(sing(DIXIT[1], ON_D - 12)))], [3, silence]),
  arrange([6, silence], [3, hodie()], [4, silence]),
  arrange([10, silence], [3, stack(nox(once(NOX)), lux(once(LUX)))]),
)

// III. ANTE LUCIFERUM (12 bars). The communion, where it is written, on
// the choir and the one voice. A heart from the first bar; at "ex
// utero" a second within it, three to her one. Then the two hearts
// alone.
// parents: THE CHANTS, THE HEARTS
const secLUCIFERUM = stack(
  ground(), fifth(.8),
  mother(),
  arrange([3, silence], [9, child()]),
  arrange([9, stack(choir(sing(SPLENDORIBUS, ON_F), .2), cantor(sing(SPLENDORIBUS, ON_F), .34))], [3, silence]),
)

// IV. NATUS EST (21 bars). Rorate's line, on the choir: the earth
// opens. Then "Hodie Christus natus est", on the choir, the one voice
// and the bells, with HODIE under it, the same three bars; the child's
// heart is outside her now, and the third is in the strings. The stars.
// Then the carol, nine bars: its four parts on the reeds, low in the
// room, its tune on the one voice; the strings are still. PAX, twice,
// under its second half. LUX, once, alone, and the strings again.
// parents: THE PARENT, THE CHANTS, THE CAROL, THE TELEGRAPH, THE HEARTS
const strings = (p) => arrange([9, p], [9, silence], [3, p])
const secNATUS = stack(
  strings(ground()), strings(fifth()),
  mother(),
  arrange([6, child()], [15, born()]),
  arrange(
    [6, stack(choir(sing(APERIATUR, ON_D), .24), reeds(sing(APERIATUR, ON_D - 12)))],
    [3, stack(choir(sing(HODIE_NATUS, ON_F + 12), .28), cantor(sing(HODIE_NATUS, ON_F)), bells(sing(HODIE_NATUS, ON_F + 12)))],
    [9, stack(reeds(stack(ros(0), ros(1), ros(2), ros(3)), .07), cantor(ros(0, -12), .3))],
    [3, silence],
  ),
  arrange([6, silence], [3, hodie()], [12, silence]),
  arrange([6, silence], [3, third(saw.slow(3).range(.4, 1))], [9, silence], [3, third()]),
  arrange([6, silence], [15, stars()]),
  arrange([13, silence], [5, pax()], [3, silence]),
  arrange([18, silence], [3, lux(once(LUX))]),
)

// ============================================================
// THE ARRANGEMENT: the player's
// ============================================================
arrange(
  [19, secSILENTIUM],
  [13, secDIXIT],
  [12, secLUCIFERUM],
  [21, secNATUS],
)
