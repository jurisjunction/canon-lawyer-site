// ============================================================
// LUX FULGEBIT — in aurora (a draft)
// Christmas, the Mass at dawn · C · the second panel of three
// 90 BPM · 92 bars · ~4:05, then it loops
// For Strudel (https://strudel.cc): paste, press play (Ctrl+Enter).
// Dedicated to the public domain (CC0 1.0).
//
// Lux fulgebit hodie super nos: quia natus est nobis Dominus: et
// vocabitur Admirabilis, Deus, Princeps pacis, Pater futuri saeculi:
// cujus regni non erit finis.
//   The people that walked in darkness have seen a great light: they
//   that dwell in the land of the shadow of death, upon them hath the
//   light shined. (Isaiah 9:2)
//   And of his kingdom there shall be no end. (Luke 1:33)
//
// Hodie Christus natus est: hodie Salvator apparuit.
//   This day Christ was born, this day our Saviour did appear.
//   (William Byrd's English, 1611)
//
// Transeamus usque Bethlehem.
//   Let us now go even unto Bethlehem. And they came with haste.
//   (Luke 2:15-16)
//
// Adeste fideles, laeti triumphantes, venite, venite in Bethlehem.
// Natum videte Regem angelorum. Venite adoremus Dominum.
//   O come, all ye faithful, joyful and triumphant, O come ye, O come
//   ye to Bethlehem; Come and behold him, born the King of Angels: O
//   come, let us adore him, Christ the Lord. (Frederick Oakeley, 1841)
//
// Quem pastores laudavere, quibus angeli dixere: Absit vobis iam
// timere, natus est Rex gloriae.
//   And the angel said unto them, Fear not. (Luke 2:10)
//   And the shepherds returned, glorifying and praising God for all
//   the things that they had heard and seen. (Luke 2:20)
//
// Maria autem conservabat omnia verba haec, conferens in corde suo.
//   But Mary kept all these things, and pondered them in her heart.
//   (Luke 2:19)
//
// THE THREE. Christmas has three Masses, in the night, at dawn and in
// the day, and this is the second of three tracks. The family's keys
// have climbed by fifths from the cloud's G to Rorate's A sharp. Three
// more fifths are F, C and G: the night, the dawn, and the day, which
// comes home. The tempos climb by fifths as well: 60, 90 and 135.
// The Magnificat antiphon of the day's second Vespers, "Hodie Christus
// natus est", says "hodie" four times. The night sang its first
// clause. Here the first is sung again, and the second after it; the
// whole belongs to the day.
//
// THE WORDS, TAPPED. The household's telegraph: a dot one step, a dash
// three, one between signs, three between letters, seven after the
// word; sixteen steps to the bar.
//   AURORA  64 steps    four bars
//   HODIE   48 steps    three bars: the length of each clause of
//                       "Hodie" as it is sung
//   MARY    48 steps    the same
// AURORA is said the whole way through, twenty-three times. MARY is said once,
// with HODIE, under "conferens in corde suo".
//
// THE CAROLS. "Adeste fideles" (John Francis Wade), one verse, its four
// parts as the Mutopia Project's edition has them (Matt Corks, after
// Wade's manuscript "Cantus Diversi", 1751; dedicated to the public
// domain, CC0 1.0). The edition is in A; here in C. The first two
// "venite adoremus" are for the two upper voices, as they are written;
// the lower two come back for the third.
// "Quem pastores laudavere", as Michael Praetorius has it at the head
// of his setting in Puericinium (1621, no. 2): the carol's four lines
// over the four parts of his Capella Fidicinia, from Ross Jallo's
// edition (CPDL). There four boys sing the lines in turn, each from
// his own place; here the pipe, from four sides. The edition is in F;
// here in C. It goes in three, a bar of his three quarters to a bar
// here, and its last line closes on the fifth, as his does: the last
// note is kept for one bar of his two.
//
// THE PARENT. From "Dominus dixit", the first panel: "Hodie Christus
// natus est", the antiphon's first clause, which is answered here by
// the second. The quoted line keeps a short hash of the parent's
// original (sha256, first 12 hex):
//   dominus-dixit.strudel.js   HODIE_NATUS   180e093706c3
// From it, and from "Rorate", it also takes the mother's heart.
// The introit and "Maria autem" are sung where they are written, on
// G, which is the dawn's fifth: they do not come to rest. The clauses
// of "Hodie" are a fourth down, on C, E and F: the dawn's own chord, as
// the night's lay on the night's.
//
// THE SOURCES, from GregoBase: the introit "Lux fulgebit" of the Mass
// at dawn (Graduale Romanum, 1961; mode VIII); "Hodie Christus natus
// est" (Liber Usualis, 1961; mode I); the antiphon "Maria autem
// conservabat", of Lauds of Christmas (Liber Usualis, 1961; mode VIII). On
// an eighth-note grid: a syllable on one note is two eighths, the notes
// of a neume one each. Under the introit the bass takes, bar by bar,
// the root of the triad of the mode that holds most of what is sung in
// that bar, and that triad's fifth after it.
//
// TIMELINE (bar / time):
//   DILUCULO           1  0:00  the ground; the stars go out
//                      5  0:11  steps
//   LUX FULGEBIT       9  0:21  Lux fulgebit hodie super nos: the walk
//                     13  0:32  quia natus est nobis Dominus
//                     17  0:43  et vocabitur Admirabilis, Deus: the choir
//                     25  1:04  cujus regni non erit finis
//   HODIE             33  1:25  Hodie Christus natus est: HODIE
//                     36  1:33  hodie Salvator apparuit: HODIE
//   TRANSEAMUS        41  1:47  the walk, whole
//                     42  1:49  Adeste fideles
//                     54  2:21  venite adoremus: the choir
//   LAUDAVERE         65  2:51  Quem pastores laudavere: in three
//                     69  3:01  quibus angeli dixere
//                     73  3:12  absit vobis iam timere
//                     77  3:23  natus est Rex gloriae
//   CONSERVABAT       81  3:33  Maria autem conservabat omnia verba haec
//                     85  3:44  conferens in corde suo: MARY, and HODIE
//                     89  3:55  the third; stars
// Nothing is said. The floor is a walk.
// ============================================================

setcpm(90/4) // one cycle = one bar

// ============================================================
// ORBITS: 1 the walk · 2 the bass · 3 the single voice and the pipe ·
//         4 the choir · 5 the strings · 6 the telegraph, the bells and
//         the stars · 7 the heart
// ============================================================

// ---------------- ROOTS

// ROOT 1. THE NOTES.
// parents: none
const ON_C = -5     // the clauses of "Hodie", written on F, A and B flat: on C, E and F
const IN_C = 3      // the carol's edition is in A
// how many units a line holds
const units = (line) => line.split(' ').reduce((k, t) => k + (t.includes('@') ? +t.split('@')[1] : 1), 0)
// a line, eight eighths to the bar
const sing = (line, t = 0) => note(mini(line)).slow(units(line) / 8).transpose(t)

// ROOT 2. THE TELEGRAPH: the household's, as in its parents.
// parents: none (it is the household's)
const CODE = { A: '.-', D: '-..', E: '.', H: '....', I: '..', M: '--', O: '---', R: '.-.', U: '..-', Y: '-.--' }
const morse = (text) => text.split(' ').map((word) =>
  word.split('').map((ch) =>
    CODE[ch].split('').map((sign) => (sign === '.' ? 'x' : 'x@3')).join(' ~ ')
  ).join(' ~@3 ')
).join(' ~@7 ') + ' ~@7'
const AURORA = morse('AURORA')   // 64 steps
const HODIE = morse('HODIE')     // 48
const MARY = morse('MARY')       // 48
// a word as a rhythm, sixteen steps to the bar
const spell = (talea) => mini(talea).slow(units(talea) / 16)
const tap = (talea, n, g) => note(n).struct(spell(talea)).s('sine').attack(.008).release(.08)
  .gain(g).room(.7).roomsize(6).orbit(6)
const aurora = () => tap(AURORA, 'g5', .06)
const hodie = () => tap(HODIE, 'c6', .07).pan(.64)
const mary = () => tap(MARY, 'e5', .085).pan(.36)

// ---------------- THE PARENT
// from dominus-dixit.strudel.js: "Hodie Christus natus est", the
// antiphon's first clause, quoted as written (sha256 180e093706c3).
// Three bars.
const HODIE_NATUS = 'f3@2 g3 a3 a3@2 a3 g3 a3 bb3 a3@2 g3@2 f3 a3 a3@3 ~@5'

// ---------------- THE CHANTS
// The introit, mode VIII: "Lux fulgebit hodie super nos" (four bars); "quia
// natus est nobis Dominus" (four); "et vocabitur Admirabilis, Deus"
// (four); "Princeps pacis, Pater futuri saeculi" (four); "cujus regni
// non erit finis" (five).
const LUX = [
  'd3 f3 g3 g3 a3 f3 a3 c4 b3 b3 a3 c4 c4 c4 a3 g3 g3 a3 g3 f3 a3 bb3 a3 g3 g3 a3 g3 g3@3 ~@2',
  'c4@2 a3@2 c4@2 c4 c4 c4 g3 a3 a3@2 a3 f3 a3 a3 bb3 a3 g3 g3 a3 g3 g3@3 ~@6',
  'g3@2 g3 f3 a3 a3 g3 g3 a3 g3 g3@2 g3@2 g3@2 g3 a3 c4 b3 c4 c4 c4 g3 a3 a3 bb3 a3 f3 f3@3',
  'f3@2 g3@2 a3@2 g3@2 a3@2 g3@2 f3@2 f3 g3 a3 a3@2 a3 f3 g3 bb3 a3 a3@3 ~@5',
  'c4 a3 a3 d4 c4 c4 c4 c4 a3 a3 f3@2 g3 f3 f3 a3 c4 b3 c4 b3 a3 b3 c4 b3 a3 g3 a3 b3 a3 g3 a3 a3 g3@2 ~@6',
]
// its twenty-one bars' roots, by the rule in the header, and three bars on C
const ROOTS = ['f', 'f', 'f', 'g', 'f', 'f', 'g', 'g', 'g', 'g', 'c', 'f', 'g', 'f', 'f', 'f', 'f', 'f', 'g', 'f', 'g', 'c', 'c', 'c']
// The antiphon's second clause: "hodie Salvator apparuit". Three bars.
const APPARUIT = 'f3@2 f3 g3 g3@2 g3@2 g3@2 g3@2 g3 a3 a3@2 g3 f3 f3@3 ~@3'
// "Maria autem conservabat omnia verba haec" (four bars), "conferens in
// corde suo" (three). Mode VIII.
const MARIA = 'g3@2 b3@2 a3@2 c4 b3 g3 a3 f3@2 a3@2 c4@2 d4@2 b3@2 c4@2 a3@2 a3@2 g3@2 a3@3 ~ a3@2 g3@2 e3@2 f3@2 g3 a3 a3@2 g3@2 g3@3 ~@7'

// ---------------- THE CAROL (Wade; Mutopia Project, CC0 1.0)
// "Adeste fideles": the two upper parts and the two lower, eight
// eighths to the bar. It begins on the fourth beat, so each line has
// three beats of rest before it: twenty-one bars.
const ADESTE = [
  '~@6 a4@2 a4@4 e4@2 a4@2 b4@4 e4@4 c#5@2 b4@2 c#5@2 d5@2 c#5@4 b4@2 a4@2 a4@4 g#4@2 f#4@2 g#4@2 a4@2 b4@2 c#5@2 g#4@4 f#4@3 e4 e4@8 e5@4 d5@2 c#5@2 d5@4 c#5@4 b4@2 c#5@2 a4@2 b4@2 g#4@3 f#4 e4@2 a4@2 a4@2 g#4@2 a4@2 b4@2 a4@4 e4@2 c#5@2 c#5@2 b4@2 c#5@2 d5@2 c#5@4 b4@2 c#5@2 d5@2 c#5@2 b4@2 a4@2 g#4@4 a4@2 d5@2 c#5@4 b4@3 a4 a4@6 ~@2',
  '~@6 e4@2 e4@4 e4@2 c#4@2 e4@4 e4@4 e4@2 e4@2 e4@2 f#4@2 e4@4 e4@2 c#4@2 c#4@2 d#4@2 e4@2 d#4@2 e4@2 e4@2 e4@2 e4@2 e4@4 d#4@3 e4 e4@8 e4@4 f#4 g#4 a4@2 f#4@2 g#4@2 a4@4 e4@2 e4@2 f#4@2 f#4@2 e4@4 e4@2 a4@2 a4@2 g#4@2 a4@2 b4@2 a4@4 e4@2 e4@2 e4@2 e4@2 e4@2 g#4@2 a4@4 g#4@2 a4@2 f#4 g#4 a4@2 e4@2 d#4@2 e4@4 e4@2 f#4@2 e4@4 e4@3 c#4 c#4@6 ~@2',
  '~@6 c#4@2 c#4@4 a3@2 a3@2 g#3@4 b3@4 a3@2 b3@2 a3@2 a3@2 a3@4 g#3@2 a3@2 a3@4 b3@2 b3@2 e3@2 c#3@2 g#3@2 f#3@2 b3@4 a3@3 g#3 g#3@8 c#4@4 d4@2 e4@2 d4@4 e4@4 e4@2 a3@2 c#4@2 d4@2 b3@3 a3 g#3@2 ~@2 ~@8 ~@8 ~@8 ~@4 ~@2 e4@2 d4@2 e4@2 b3@2 b3@2 b3@4 a3@4 a3@4 g#3@3 a3 a3@6 ~@2',
  '~@6 a2@2 a2@4 c#3@2 a2@2 e3@4 g#3@4 a3@2 g#3@2 a3@2 d3@2 e3@4 e3@2 f#3@2 f#3@4 e3@2 b2@2 b2@2 a2@2 g#2@2 a2@2 b2@4 b2@3 e3 e3@8 c#4@4 b3@2 a3@2 b3@4 a3@4 g#3@2 a3@2 f#3@2 d3@2 e3@4 e3@2 ~@2 ~@8 ~@8 ~@8 ~@4 ~@2 a3@2 b3@2 a3@2 g#3@2 f#3@2 e3@2 d3@2 c#3@2 d3@2 e3@4 e3@3 a2 a2@6 ~@2',
]
const adeste = (i, t = 0) => sing(ADESTE[i], IN_C + t)

// ---------------- THE SECOND CAROL (Praetorius, 1621; ed. Ross Jallo, CPDL)
// "Quem pastores laudavere": the Capella Fidicinia's four parts, six
// eighths to the bar, sixteen bars; and the top part's four lines, four
// bars each.
const QUEM = [
  'f4@4 a4@2 c5@2 a#4@2 a4@2 a#4@2 c5@2 d5@2 c5@2 g4@4 a4@2 a#4@2 c5@2 a#4@2 a4@2 g4@2 f4@4 d4@2 e4@2 c4@4 a4@4 a#4@2 c5@4 d5@2 c5@4 g4@2 a4@2 f4@4 a#4@4 a#4@2 a4@2 g4@2 c5@2 c5@2 a4@2 b4@2 c5@6',
  'c4@4 c4@2 e4@2 d4@2 c4@2 d4@2 f4@2 f4@2 e4@2 e4@4 f4@4 e4@2 d4@4 e4@2 a4@4 g4@2 g4@2 e4@4 c4@2 f4@4 e4@4 g4@2 e4@2 f4@2 e4@2 f4@2 c4@4 g4@2 d4@4 f4@2 c4@4 e4@2 d4@2 d4@2 e4@6',
  'a3@4 a3@2 g3@2 f3 g3 a3@2 f3@2 f3@2 a#3@2 g3@2 c4@4 c4@2 d4@2 c4@2 f3@4 c4@2 c4@4 b3@2 c4@2 g3@4 a3 a#3 c4@2 d4@2 g3@4 a#3@2 a3 a#3 c4@2 c4@2 c4@2 a3@4 d3@2 g3@4 f3@2 g3@2 a3@2 g3@2 a3@2 g3@2 g3@6',
  'f3@4 f3@2 c3@2 d3 e3 f3@2 a#2@2 a2@2 a#2@2 c3@2 c3@4 f3 e3 d3@2 a2@2 a#2@4 c3@2 f2@4 g2@2 c3@2 c3@4 f3@4 d3@2 c3@4 g2@2 a2@3 a#2 c3@2 f2@2 f2@4 g2 a2 a#2@2 g2@2 d3@2 e3@2 f3@2 c3@2 f3@2 g3@2 c3@6',
]
const LINES = [
  'f4@4 a4@2 c5@2 a#4@2 a4@2 a#4@2 c5@2 d5@2 c5@2 g4@4',
  'a4@2 a#4@2 c5@2 a#4@2 a4@2 g4@2 f4@4 d4@2 e4@2 c4@4',
  'a4@4 a#4@2 c5@4 d5@2 c5@4 g4@2 a4@2 f4@4',
  'a#4@4 a#4@2 a4@2 g4@2 c5@2 c5@2 a4@2 b4@2 c5@6',
]
const FROM_F = -5   // the edition is in F
const quem = (i, t = 0) => note(mini(QUEM[i])).slow(16).transpose(FROM_F + t)

// ---------------- THE INSTRUMENTS
// parents: none
const cantor = (p, g = .4) => p.s('gm_voice_oohs').attack(.05).release(.8).gain(g).room(.8).roomsize(8).orbit(3)
const choir = (p, g = .24) => p.s('gm_choir_aahs').attack(.06).release(.8).gain(g).room(.8).roomsize(8).orbit(4)
const bells = (p, g = .12) => p.s('gm_tubular_bells').gain(g).room(.9).roomsize(9).orbit(6)
// the shepherds' pipe
const pipe = (p, g = .3) => p.s('gm_recorder').attack(.03).release(.25).gain(g).room(.6).roomsize(5).orbit(3)
const viols = (p, g = .1) => p.s('gm_string_ensemble_1').attack(.08).release(.5).lpf(2400).gain(g).room(.6).orbit(5)
// the ground, its fifth, and the third: the night's, a fifth up
const ground = (g = 1) => note('[c2,c3]').s('gm_string_ensemble_1').attack(2).release(4).lpf(700)
  .gain(.1).velocity(g).room(.7).orbit(5)
const fifth = (g = 1) => note('[g3,c4]').s('gm_string_ensemble_1').attack(2).release(4).lpf(1200)
  .gain(.06 * g).room(.7).orbit(5)
const third = (g = 1) => note('[e4,g4]').s('gm_string_ensemble_1').attack(2.5).release(4).lpf(1800)
  .gain(.05).velocity(g).room(.8).orbit(5)
// the stars, going out
const stars = (g = 1) => note('<c6 g6 e6 d6 g5 a6 e5 c7 d5 g6>*8').s('gm_celesta').degradeBy(.8)
  .gain(.11).velocity(g).room(.9).roomsize(8).delay(.4).delaytime(.75).delayfeedback(.5)
  .pan(sine.fast(1.3).range(.2, .8)).orbit(6)
// the light: the dawn's fifth, G, in an octave, high and soft. G is in
// every chord the carols come to rest on, and it is the chants' final.
// It opens the whole way through, slowly; it grows until the second
// carol, stays through it, and draws back under "Maria autem".
const light = (bars) => note('[g4,g5]').s('gm_string_ensemble_1').attack(2).release(4)
  .lpf(saw.slow(bars).range(250, 2200)).gain(.045)
  .velocity(arrange([64, saw.slow(64).range(.25, 1)], [16, pure(1)], [bars - 80, saw.slow(bars - 80).range(1, .4)]))
  .room(.8).orbit(5)

// ---------------- THE WALK
// parents: none
// a step on one and three, and a light one between
const steps = (g = 1) => stack(
  s('bd ~ bd ~').bank('RolandTR808').end(.25).lpf(170).gain(.5 * g),
  s('~ hh ~ hh').bank('RolandTR808').gain(.1 * g).hpf(6000),
).orbit(1)
const strung = (p, g = .5) => p.s('gm_acoustic_bass').release(.3).lpf(900).gain(g).orbit(2)
// under the introit: the root on one, the triad's fifth on three
const FIFTH = { c: 'g2', d: 'a2', e: 'b2', f: 'c3', g: 'd3', a: 'e3' }
const walk = () => strung(stack(
  note('<' + ROOTS.map((r) => r + '2').join(' ') + '>').struct('x ~ ~ ~'),
  note('<' + ROOTS.map((r) => FIFTH[r]).join(' ') + '>').struct('~ ~ x ~'),
))

// ---------------- THE HEART, from "Dominus dixit" (and its parents)
// The mother's: fifty to the minute; lub, and dub three tenths of a
// second after.
// parents: Dominus dixit
const MOTHER = 50 * 4 / 90 // beats to the bar
const mother = (g = 1) => stack(
  s('bd').bank('RolandTR808').end(.3).lpf(140).gain(.6 * g).fast(MOTHER),
  s('bd').bank('RolandTR808').end(.25).speed(1.25).lpf(190).gain(.34 * g).fast(MOTHER).late(.1125),
).pan(.42).orbit(7)

// ============================================================
// THE SECTIONS
// ============================================================

// I. DILUCULO (8 bars). The ground, coming up. The night's stars, going
// out. From the fifth bar, steps.
// parents: THE INSTRUMENTS, THE WALK
const secDILUCULO = stack(
  ground(saw.slow(8).range(.2, 1)),
  stars(saw.slow(8).range(1, 0)),
  arrange([4, silence], [4, steps(.5)]),
)

// II. LUX FULGEBIT (24 bars). The introit, where it is written, on the
// one voice; the choir joins at "et vocabitur Admirabilis". The walk:
// steps, and the bass on the introit's roots. Three bars of the walk
// alone.
// parents: THE CHANTS, THE WALK
const secLUX = stack(
  arrange([4, steps(.7)], [20, steps()]),
  walk(),
  arrange([4, cantor(sing(LUX[0]))], [4, cantor(sing(LUX[1]))], [4, cantor(sing(LUX[2]))],
    [4, cantor(sing(LUX[3]))], [5, cantor(sing(LUX[4]))], [3, silence]),
  arrange([8, silence], [4, choir(sing(LUX[2]), .2)], [4, choir(sing(LUX[3]), .2)],
    [5, choir(sing(LUX[4]), .22)], [3, silence]),
)

// III. HODIE (8 bars). The walk stops. The ground and its fifth. The
// night's clause, on the choir and the bells; then the dawn's, "hodie
// Salvator apparuit", with the one voice as well. HODIE under each.
// Then two bars: steps again.
// parents: THE PARENT, THE CHANTS, THE TELEGRAPH
const secHODIE = stack(
  ground(), fifth(),
  arrange(
    [3, stack(choir(sing(HODIE_NATUS, ON_C + 12), .22), bells(sing(HODIE_NATUS, ON_C + 12), .09))],
    [3, stack(choir(sing(APPARUIT, ON_C + 12), .26), cantor(sing(APPARUIT, ON_C)), bells(sing(APPARUIT, ON_C + 12)))],
    [2, silence],
  ),
  arrange([3, hodie()], [3, hodie()], [2, silence]),
  arrange([6, silence], [2, steps(.6)]),
)

// IV. TRANSEAMUS (24 bars). The walk, whole. "Adeste fideles": the tune
// on the pipe, the upper three parts on the strings, the lowest on the
// bass. At "venite adoremus" the choir, with them. Three bars of steps.
// parents: THE CAROL, THE WALK
const upper = (t = 0) => stack(adeste(0, t), adeste(1, t), adeste(2, t))
const secTRANSEAMUS = stack(
  steps(),
  arrange([21, stack(pipe(adeste(0)), viols(upper(-12)), strung(adeste(3, -12), .45))], [3, silence]),
  // the choir comes in at "venite": the upbeat, on the fourth beat of the thirteenth bar
  // here, and then the carol's thirteenth bar, which is the fourteenth here
  arrange([12, silence], [1, choir(upper(-12).early(12), .2).mask('0 0 0 1')],
    [8, choir(upper(-12).early(13), .2)], [3, silence]),
  arrange([21, silence], [3, strung(note('c2 ~ g2 ~'), .4)]),
)

// V. LAUDAVERE (16 bars). They have come, and the walk stops. "Quem
// pastores laudavere", in three: his four parts on the strings; the
// tune on the pipe, a line at a time, each from another side.
// parents: THE SECOND CAROL
const boy = (k, where) => pipe(note(mini(LINES[k])).slow(4).transpose(FROM_F + 12), .28).pan(where)
const secLAUDAVERE = stack(
  viols(stack(quem(0), quem(1), quem(2), quem(3)), .11),
  arrange([4, boy(0, .2)], [4, boy(1, .8)], [4, boy(2, .35)], [4, boy(3, .65)]),
)

// VI. CONSERVABAT (12 bars). The ground and its
// fifth; a heart. "Maria autem conservabat omnia verba haec", on the
// one voice, alone. Under "conferens in corde suo", three bars, MARY
// and HODIE together: they are the same length. Then the third, and
// the last stars.
// parents: THE CHANTS, THE TELEGRAPH, THE HEART
const secCONSERVABAT = stack(
  ground(), fifth(),
  mother(),
  arrange([7, cantor(sing(MARIA))], [5, silence]),
  arrange([4, silence], [3, stack(mary(), hodie())], [5, silence]),
  arrange([8, silence], [4, third(saw.slow(4).range(.3, 1))]),
  arrange([8, silence], [4, stars(.5)]),
)

// ============================================================
// THE ARRANGEMENT: the player's
// ============================================================
// AURORA, four bars, and the light run over everything, unbroken. (The
// light's 64 and 16 are the bars before the second carol and the
// carol's own.)
// parents: THE TELEGRAPH, every section
const OVER = stack(aurora(), light(92))
arrange(
  [8, secDILUCULO],
  [24, secLUX],
  [8, secHODIE],
  [24, secTRANSEAMUS],
  [16, secLAUDAVERE],
  [12, secCONSERVABAT],
).stack(OVER)
