// ============================================================
// GO, TELL IT — after the Masses (a draft)
// Christmas, the dismissal · D, and then E · not a fourth panel: what follows
// 101.25 BPM · 40 bars · ~1:35, then it loops
// For Strudel (https://strudel.cc): paste, press play (Ctrl+Enter).
// Dedicated to the public domain (CC0 1.0).
//
// Ite, missa est.
//
// How beautiful upon the mountains are the feet of him that bringeth
// good tidings, that publisheth peace; that bringeth good tidings of
// good, that publisheth salvation; that saith unto Zion, Thy God
// reigneth! (Isaiah 52:7, the first reading of the Mass in the day)
//
// And when they had seen it, they made known abroad the saying which
// was told them concerning this child. (Luke 2:17)
//
// Go, tell it on the mountain, over the hills and everywhere; go, tell
// it on the mountain that Jesus Christ is born.
//   (an African-American spiritual; the text as John W. Work gave it)
//
// Hodie Christus natus est.
//   This day Christ was born. (William Byrd's English, 1611)
//
// AFTER THE THREE. Christmas has three Masses and the triptych has
// three panels: F, C and G, at 60, 90 and 135. This is not a fourth.
// It is what is done when the Mass is over. The next fifth after G is
// D, where the family's keys first went when they left home; the next
// tempo by the same rule is 202.5, and it is taken at half: 101.25.
//
// THE WORDS, TAPPED. The household's telegraph: a dot one step, a dash
// three, one between signs, three between letters, seven after the
// word; sixteen steps to the bar.
//   HODIE   48 steps    three bars
//   BORN    48 steps    the same
// They are tapped together at the beginning and the end, and BORN by
// itself under the last "that Jesus Christ is born".
//
// THE TUNE, from the hymn as hymnary.org has it (Worship & Rejoice,
// 2003, no. 218; MusicXML), in F; here in D. Only the tune is taken:
// the top line. The harmony is the household's own, written out, two
// chords to the bar, and not by rule this time: it is Christmas. The
// refrain goes down through the sixth and the second to a G over A,
// borrows a seventh to reach the fourth, and comes home by a
// diminished chord and an Amen; the verse turns on an E major for "a
// holy light". The last refrain is a tone higher, on E: its last
// "born" is cut short for the B that leads there.
//
// THE PARENT. From "Puer natus est", the third panel: "Hodie Christus
// natus est", the antiphon's first clause, which the night sang, the
// dawn answered and the day sang whole. Here the bells ring it, on D,
// F sharp and G. The quoted line keeps a short hash of the parent's
// original (sha256, first 12 hex):
//   puer-natus-est.strudel.js   ANTIPHON   180e093706c3
// From "Lux fulgebit" it takes the walk and the shepherds' pipe, which
// has the verse: "While shepherds kept their watching".
//
// TIMELINE (bar / time):
//   THE BELLS          1  0:00  Hodie Christus natus est: HODIE, and BORN
//   GO                 5  0:09  Go, tell it on the mountain: one voice
//   WHILE SHEPHERDS   13  0:28  the verse, on the pipe
//   TELL IT           21  0:47  the refrain: the choir
//   EVERYWHERE        29  1:06  the refrain, a tone up: everything
//                     34  1:18  that Jesus Christ is born: BORN
//   ITE               37  1:25  hands, going off; HODIE, and BORN
// ============================================================

setcpm(101.25/4) // one cycle = one bar

// ============================================================
// ORBITS: 1 the walk and the hands · 2 the bass · 3 the single voice
//         and the pipe · 4 the choir and the reeds · 5 the strings ·
//         6 the telegraph and the bells
// ============================================================

// ---------------- ROOTS

// ROOT 1. THE NOTES.
// parents: none
const TO_D = -3     // the tune's file is in F; and the clause of "Hodie" lies on F
// how many units a line holds
const units = (line) => line.split(' ').reduce((k, t) => k + (t.includes('@') ? +t.split('@')[1] : 1), 0)
// a chant, eight eighths to the bar; the tune, sixteen sixteenths
const sing = (line, t = 0) => note(mini(line)).slow(units(line) / 8).transpose(t)
const tune = (line, t = 0) => note(mini(line)).slow(units(line) / 16).transpose(TO_D + t)

// ROOT 2. THE TELEGRAPH: the household's, as in its parents.
// parents: none (it is the household's)
const CODE = { B: '-...', D: '-..', E: '.', H: '....', I: '..', N: '-.', O: '---', R: '.-.' }
const morse = (text) => text.split(' ').map((word) =>
  word.split('').map((ch) =>
    CODE[ch].split('').map((sign) => (sign === '.' ? 'x' : 'x@3')).join(' ~ ')
  ).join(' ~@3 ')
).join(' ~@7 ') + ' ~@7'
const HODIE = morse('HODIE')   // 48 steps
const BORN = morse('BORN')     // 48
// a word as a rhythm, sixteen steps to the bar
const spell = (talea) => mini(talea).slow(units(talea) / 16)
const tap = (talea, n, g) => note(n).struct(spell(talea)).s('sine').attack(.008).release(.08)
  .gain(g).room(.6).roomsize(5).orbit(6)
const hodie = () => tap(HODIE, 'a5', .07).pan(.64)
const born = () => tap(BORN, 'd6', .07).pan(.36)

// ---------------- THE PARENT
// from puer-natus-est.strudel.js: "Hodie Christus natus est", the first
// line of its ANTIPHON, quoted as written (sha256 180e093706c3). Three
// bars.
const HODIE_NATUS = 'f3@2 g3 a3 a3@2 a3 g3 a3 bb3 a3@2 g3@2 f3 a3 a3@3 ~@5'

// ---------------- THE TUNE
// The refrain: "Go, tell it on the mountain, over the hills and
// everywhere; go, tell it on the mountain that Jesus Christ is born."
// Eight bars, its last note held. The verse's upbeat is kept apart.
const REFRAIN_END = 'a4@8 a4@3 g4 f4@3 d4 c4@8 f4@8 g4@2 g4@4 g4@2 f4@4 g4@4 a4@3 g4 a4@3 g4 f4@8 a4@8 a4@3 g4 f4@3 d4 c4@8 f4@4 f4@4 a4@4 a4@4 g4@3 f4 g4@4 f4@16'
const UPBEAT = '~@12 f4@4'
// The verse: eight bars.
const VERSE = 'a4@4 c5@4 c5@4 d5@4 c5@4 a4@8 f4@4 g4@4 g4@4 f4@4 g4@4 a4@12 f4@4 a4@4 c5@4 c5@4 d5@4 c5@4 a4@8 f4@4 g4@4 g4@4 f4@4 d4@4 c4@16'
// the third form stops on "born" at the half bar, for the turn to E
const REFRAIN_TURN = 'a4@8 a4@3 g4 f4@3 d4 c4@8 f4@8 g4@2 g4@4 g4@2 f4@4 g4@4 a4@3 g4 a4@3 g4 f4@8 a4@8 a4@3 g4 f4@3 d4 c4@8 f4@4 f4@4 a4@4 a4@4 g4@3 f4 g4@4 f4@8 ~@8'

// ---------------- THE HARMONY: the household's, two chords to the bar
// parents: none
const CHORD = {
  'D': '[a3,d4,f#4]', 'D/F#': '[a3,d4,f#4]', 'D/A': '[a3,d4,f#4]', 'D7': '[a3,c4,d4,f#4]',
  'Bm7': '[a3,b3,d4,f#4]', 'F#m7': '[a3,c#4,e4]', 'Em7': '[g3,b3,d4,e4]', 'G/A': '[g3,b3,d4]',
  'A': '[a3,c#4,e4]', 'A7': '[g3,a3,c#4,e4]', 'G': '[g3,b3,d4]', 'Gmaj7': '[g3,b3,d4,f#4]',
  'G/D': '[g3,b3,d4]', 'G#dim7': '[g#3,b3,d4,f4]', 'E7': '[g#3,b3,d4,e4]', 'B7': '[a3,b3,d#4,f#4]',
}
const BASS = {
  'D': 'd2', 'D/F#': 'f#2', 'D/A': 'a1', 'D7': 'd2', 'Bm7': 'b1', 'F#m7': 'f#2', 'Em7': 'e2', 'G/A': 'a1',
  'A': 'a1', 'A7': 'a1', 'G': 'g1', 'Gmaj7': 'g1', 'G/D': 'd2', 'G#dim7': 'g#1', 'E7': 'e2', 'B7': 'b1',
}
// the refrain; the same with the turn to E at its end; the verse
const CH_R = ['D', 'Bm7', 'F#m7', 'Bm7', 'Em7', 'G/A', 'D', 'D', 'D', 'D7', 'G', 'G#dim7', 'D/A', 'A7', 'G/D', 'D']
const CH_T = CH_R.slice(0, 15).concat(['B7'])
const CH_V = ['D', 'Bm7', 'Gmaj7', 'D/F#', 'Em7', 'G/A', 'D', 'D', 'D', 'Bm7', 'Gmaj7', 'D/F#', 'E7', 'E7', 'A', 'A7']
const two = (names, of) => note('<' + names.map((n) => of[n]).join(' ') + '>').fast(2)

// ---------------- THE INSTRUMENTS
// parents: Lux fulgebit (the pipe, the strung bass, the steps)
const cantor = (p, g = .42) => p.s('gm_voice_oohs').attack(.03).release(.4).gain(g).room(.6).roomsize(5).orbit(3)
const choir = (p, g = .26) => p.s('gm_choir_aahs').attack(.03).release(.4).gain(g).room(.6).roomsize(5).orbit(4)
const bells = (p, g = .13) => p.s('gm_tubular_bells').gain(g).room(.8).roomsize(8).orbit(6)
const pipe = (p, g = .3) => p.s('gm_recorder').attack(.03).release(.25).gain(g).room(.6).roomsize(5).orbit(3)
const reeds = (p, g = .1) => p.s('gm_church_organ').lpf(1800).gain(g).room(.5).orbit(4)
const strung = (p, g = .5) => p.s('gm_acoustic_bass').release(.3).lpf(900).gain(g).orbit(2)
const ground = (g = 1) => note('[d2,d3]').s('gm_string_ensemble_1').attack(1.5).release(3).lpf(700)
  .gain(.1).velocity(g).room(.7).orbit(5)
const fifth = (g = 1) => note('[a3,d4]').s('gm_string_ensemble_1').attack(1.5).release(3).lpf(1200)
  .gain(.06 * g).room(.7).orbit(5)
const third = (g = 1) => note('[f#4,a4]').s('gm_string_ensemble_1').attack(1.5).release(3).lpf(1800)
  .gain(.05 * g).room(.8).orbit(5)

// ---------------- THE WALK AND THE HANDS
// parents: Lux fulgebit
// a step on one and three; hands on two and four; something shaken between
const steps = (g = 1) => s('bd ~ bd ~').bank('RolandTR808').end(.25).lpf(170).gain(.5 * g).orbit(1)
const hands = (g = 1) => s('~ cp ~ cp').bank('RolandTR808').gain(.4).velocity(g).room(.3).roomsize(2).orbit(1)
const shaken = (g = 1) => s('hh*8').bank('RolandTR808').gain('[.14 .06]*4').velocity(g).hpf(6000).orbit(1)
const twice = (g = 1) => s('~ cp ~ [cp cp]').bank('RolandTR808').gain(.4).velocity(g).room(.3).roomsize(2).orbit(1)
const fill = () => s('sd*4 sd*8').bank('RolandTR808').gain(saw.range(.15, .45)).room(.3).roomsize(2).orbit(1)
// the bass: each chord's bass note, on one and three; leaping(.) adds its octave on two and four
const walk = (names) => strung(two(names, BASS).struct('x ~ x ~'))
const leaping = (names) => stack(walk(names), strung(two(names, BASS).transpose(12).struct('~ x ~ x'), .3))
// the reeds: held, or struck off the beat
const held = (names, g = .07) => reeds(two(names, CHORD), g).attack(.05).release(.3)
const struck = (names, g = .1) => reeds(two(names, CHORD).struct('[~ x]*4'), g).release(.08)
// a tone up
const up = (p) => p.transpose(2)

// ============================================================
// THE SECTIONS
// ============================================================

// I. THE BELLS (4 bars). The ground. "Hodie Christus natus est" on the
// bells, and the choir under them, quietly: three bars, with HODIE and
// BORN tapped together. Then hands.
// parents: THE PARENT, THE TELEGRAPH
const secBELLS = stack(
  ground(saw.slow(4).range(.4, 1)), fifth(),
  arrange([3, stack(bells(sing(HODIE_NATUS, TO_D + 12)), choir(sing(HODIE_NATUS, TO_D), .16))], [1, silence]),
  arrange([3, stack(hodie(), born())], [1, silence]),
  arrange([3, silence], [1, hands(.7)]),
)

// II. GO (8 bars). One voice, the refrain; steps, hands, and the bass,
// which already knows where the harmony goes. On the last beat the
// pipe takes the verse's upbeat.
// parents: THE TUNE, THE HARMONY, THE WALK AND THE HANDS
const secGO = stack(
  steps(.8), hands(), walk(CH_R),
  cantor(tune(REFRAIN_END)),
  arrange([7, silence], [1, pipe(tune(UPBEAT, 12))]),   // the pipe's own upbeat to the verse
)

// III. WHILE SHEPHERDS (8 bars). The verse, on the shepherds' pipe; the
// reeds held under it, and E major at "a holy light".
// parents: THE TUNE, THE HARMONY, THE WALK AND THE HANDS
const secSHEPHERDS = stack(
  steps(.8), hands(.8), walk(CH_V),
  held(CH_V),
  pipe(tune(VERSE, 12)),
)

// IV. TELL IT (8 bars). The refrain, answered: the choir with the one
// voice; the reeds struck off the beat; something shaken. In the last
// bar "born" stops short, the snare runs, and the harmony turns.
// parents: THE TUNE, THE HARMONY, THE WALK AND THE HANDS
const secTELL = stack(
  steps(), hands(), shaken(), walk(CH_T),
  struck(CH_T), held(CH_T, .04),
  choir(tune(REFRAIN_TURN)), cantor(tune(REFRAIN_TURN), .3),
  arrange([7, silence], [1, fill()]),
)

// V. EVERYWHERE (8 bars). A tone up, on E. The refrain with everything:
// the pipe and the bells over it, the bass leaping, the hands doubled.
// Under "that Jesus Christ is born", three bars, BORN.
// parents: THE TUNE, THE HARMONY, THE WALK AND THE HANDS, THE TELEGRAPH
const secEVERYWHERE = stack(
  steps(), twice(), shaken(),
  up(stack(
    leaping(CH_R), struck(CH_R, .11), held(CH_R, .05),
    choir(tune(REFRAIN_END), .28), cantor(tune(REFRAIN_END), .3),
    pipe(tune(REFRAIN_END, 12), .2), bells(tune(REFRAIN_END, 12), .09),
    arrange([5, silence], [3, born()]),
  )),
)

// VI. ITE (4 bars). On E still: the ground, its fifth and the third.
// Hands, going off. HODIE and BORN once more, together.
// parents: THE TELEGRAPH
const secITE = stack(
  up(stack(ground(), fifth(), third(), arrange([3, stack(hodie(), born())], [1, silence]))),
  hands(saw.slow(4).range(1, 0)),
)

// ============================================================
// THE ARRANGEMENT: the player's
// ============================================================
arrange(
  [4, secBELLS],
  [8, secGO],
  [8, secSHEPHERDS],
  [8, secTELL],
  [8, secEVERYWHERE],
  [4, secITE],
)
