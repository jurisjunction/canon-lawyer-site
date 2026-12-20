// ============================================================
// RORATE — the Mary mix (a club form; a draft)
// The Fourth Sunday of Advent, Year B · A sharp · the O antiphons, the Advent prose and a French carol, on a Euclidean bell, with a name in Morse
// 128 BPM · 147 bars · ~4:36, then it loops
// For Strudel (https://strudel.cc): paste, press play (Ctrl+Enter).
// Dedicated to the public domain (CC0 1.0), except Handel's line,
// which keeps its notice (THE SOURCES, below).
//
// "And David danced before the LORD with all his might" (2 Samuel
// 6:14). "For, lo, as soon as the voice of thy salutation sounded in
// mine ears, the babe leaped in my womb for joy" (Luke 1:44).
//
// The house mix of "Rorate" builds a house and takes it down. The ark
// mix (rorate.club.strudel.js) dances before the ark, to one rhythm,
// counted out. This is the ark mix with one thing added: a name.
//
// THE NAME. The household's telegraph taps a word in Morse: a dot is
// one step and a dash three, with one step between signs, three between
// letters and seven after the word. MARY is  -- .- .-. -.--  which
// comes to 41 steps, and with the seven after it 48: four bars of
// twelve exactly, and that is one strain of the hymn as it is danced.
//   bar 1   x--.x--...x.   M, and the dot of A
//   bar 2   x--...x.x--.   the dash of A; R begins
//   bar 3   x...x--.x.x-   R ends; Y begins
//   bar 4   -.x--.......   Y ends; the gap after the word
// The first three bars each begin with a stroke; a dash is one beat of
// the bar and a dot a third of one; and the gap falls where the strain
// takes its breath before the upbeat. HOUSE is 50 steps, and so is
// DAVID. Neither fits the bar: each comes round two steps late, and
// later every time. "David was promised a house. Mary is made one."
// Where it is heard:
//   * in the build, David's hammer, the block of wood, taps HOUSE (a
//     high tap for a dot, a low one for a dash). It will not sit in the
//     bar, and it gives up when the kick comes;
//   * under the "Ave Maria", when "Maria" has been sung, a telegraph's
//     tone says MARY three times: "Fear not, Mary" (Luke 1:30);
//   * in the two drops that dance the hymn, the saws' stabs spell MARY
//     on the hymn's chords, once to each strain, dashes held and dots
//     short;
//   * at the end, under the hymn in six, the tone says it once more at
//     half the speed, eight bars.
//
// THE RHYTHM. A Euclidean rhythm E(k,n) spreads k strokes over n steps
// as evenly as whole steps allow (Godfried Toussaint, "The Euclidean
// Algorithm Generates Traditional Musical Rhythms", 2005). The hymn
// "O Come, Divine Messiah" is in six, so the bar has twelve steps, and
// the Church sings seven O antiphons, so the bell has seven strokes:
// E(7,12). Turned to begin on the right stroke, that is the bell of the
// West African and Cuban dances in twelve, x.x.xx.x.x.x, which Toussaint
// shows to be Euclidean. "Wisdom hath builded her house, she hath hewn
// out her seven pillars" (Proverbs 9:1).
// The bell is counted in, one stroke for each antiphon as it is sung:
//   O Sapientia     E(1,12)  x...........   the downbeat
//   O Adonai        E(2,12)  x.....x.....   the half bar
//   O Radix Iesse   E(3,12)  x...x...x...   three against the floor's four
//   O Clavis David  E(4,12)  x..x..x..x..   the floor's four
//   O Oriens        E(5,12)  x..x.x..x.x.
//   O Rex gentium   E(6,12)  x.x.x.x.x.x.   the hymn's six
//   O Emmanuel      E(7,12)  x.x.xx.x.x.x   the bell
// The hand drums are E(5,12). Where the
// chant is in straight time, the bell has seven in sixteen, E(7,16),
// and the dew falls on E(5,16), turned a step every bar. At the end the
// bell gives its strokes back, one a bar, to none: "And I saw no temple
// therein" (Revelation 21:22).
//
//   Seven pillars     the build: the seven O antiphons, each to its
//                     first bar line, and the bell gaining a stroke with
//                     each. The kick comes with the third, the shaker
//                     with the fourth, the hand drums with the fifth.
//   David dances      the first drop: the whole bell, and the hymn as a
//                     dance, on the saws and the choir, in our harmony.
//   Overshadowed      the floor is gone: "Ave Maria, gratia plena:
//                     Dominus tecum" under the cloud, and two hearts,
//                     the child's three to each of the mother's, which
//                     is the bar's own six. Then the babe leaps.
//   The ark comes up  the second drop, in straight time: seven in
//                     sixteen. Last Sunday's gradual, "Qui sedes,
//                     Domine, super Cherubim", is the bass; over it the
//                     communion, "Ecce virgo concipiet".
//   Rorate            the burned house: one voice, the refrain of the
//                     Advent prose. Then the dew, "Comfort ye", and
//                     "aperiatur terra, et germinet Salvatorem", the
//                     last build.
//   Come to earth     the third drop: the hymn, whole, twice.
//   No temple         "Gaude! Gaude!", seven in sixteen. Then the hymn's
//   therein           first strain in six, and the bell gives its
//                     strokes back. "Et vocabitur nomen ejus Emmanuel";
//                     two hearts; the hook; and a knock at the door
//                     (Revelation 3:20).
//
// The lines, the harmony, the parents and the sources are the house
// mix's (rorate.strudel.js), where they are described: the hymn is
// harmonized by rule from the O antiphons, and never comes home to its
// own major. As with the other club forms, this one stands beside its
// track and is not itself part of the household. Its quoted lines:
//   ad-te-levavi.strudel.js   RORATE   1172fda2cfe0
//   ad-te-levavi.strudel.js   RORATE   fceb05a531d9
//   ad-te-levavi.strudel.js   VIRI   fd123dbc28e8
//   populus-sion.strudel.js   COMFORT   375676ca79aa
//   gaudete.strudel.js   QUI_SEDES   bd4ec61473fc
//
// THE SOURCES:
//   the O antiphons    from GregoBase: Liber Usualis (1961), pp. 340-342,
//                      and "O Radix Iesse" from the Antiphonale Romanum
//                      II (2009); all in mode II
//   the propers        Graduale Romanum, from GregoBase: the introit
//                      (1974), the offertory and the communion (1908)
//   the hymn           the tune VENEZ, DIVIN MESSIE, a French noel of
//                      the sixteenth century, public domain; the
//                      harmony is ours
//   Handel             "Comfort ye" (Messiah, 1741), as "Populus Sion"
//                      quotes it, from the Mutopia Project's edition,
//                      typeset by Nicolas Sceaux (2009) after Chrysander
//                      (1902), licensed under the Creative Commons
//                      Attribution 3.0 licence:
//                      https://www.mutopiaproject.org
//
// TIMELINE (bar / time):
//   SEVEN PILLARS                 1  0:00  the build: seven antiphons; the bell takes a stroke for each; the hammer taps HOUSE
//                                 6  0:09  O Adonai: two strokes
//                                10  0:17  O Radix Iesse: three; the kick; the hammer gives up
//                                14  0:24  O Clavis David: four
//                                18  0:32  O Oriens: five
//                                22  0:39  O Rex gentium: six
//                                26  0:47  O Emmanuel: seven, the whole bell
//   DAVID DANCES                 30  0:54  the first drop: seven in twelve; the hymn; the stabs spell MARY
//                                38  1:09  "Sweet Saviour, haste"
//   OVERSHADOWED                 46  1:24  the floor is gone; "Ave Maria"; two hearts
//                                50  1:32  "Fear not, Mary": her name, in Morse
//                                55  1:41  "Dominus tecum"
//                                58  1:47  the babe leaps
//   THE ARK COMES UP             62  1:54  the second drop: seven in sixteen; "Ecce virgo"
//                                70  2:09  "Ecce virgo concipiet, et pariet filium"
//   RORATE                       78  2:24  the burned house; the dew; the earth opens
//                                86  2:39  the dew, five in sixteen; "Comfort ye"
//                                94  2:54  "aperiatur terra": the last build
//   COME TO EARTH               102  3:09  the third drop: the hymn, whole, twice
//                               114  3:32  again, with the choir on top
//   NO TEMPLE THEREIN           126  3:54  "Gaude! Gaude!"; the walls come down
//                               131  4:04  the hymn; the bell gives its strokes back; MARY, slowly
//                               139  4:19  "et vocabitur nomen ejus Emmanuel"
//                               144  4:28  the hook: he shall so come
//                               146  4:32  a knock at the door
// No text-to-speech: nothing is said, everything is sung or played.
// ============================================================

setcpm(128/4) // one cycle = one bar

// ============================================================
// ORBITS: 1 the floor · 2 the bass · 3 the soloists · 4 the choir and
//         reeds · 5 the organ, strings and the wind · 6 plucks, celesta
//         and harp · 7 the saws · 8 the hearts · 9 the bell, the hand
//         drums and the block of wood
// ============================================================

// ---------------- ROOTS

// ROOT 1. THE NOTES. Every chant is sung with its final on A sharp.
// parents: none
const ON_D = 8      // finals on D: the O antiphons, the introit, the communion, "Veni, veni"
const ON_G = 3      // on G: the offertory, the Rorate, last Sunday's gradual, the hook
const HYMN = 3      // the hymn, written in B flat, sung in C sharp
const HANDEL = -3   // "Comfort ye", written in E, sung in C sharp
// how many units a line holds
const units = (line) => line.split(' ').reduce((k, t) => k + (t.includes('@') ? +t.split('@')[1] : 1), 0)
// a chant, eight eighths to the bar
const sing = (line, t) => note(mini(line)).slow(units(line) / 8).transpose(t)
// Handel at half speed, eight of his sixteenths to the bar
const broad = (line, t) => note(mini(line)).slow(units(line) / 8).transpose(t)
// the hymn in six: one of its bars to the bar
const hymn = (line, o = 0) => note(mini(line)).slow(units(line) / 6).transpose(HYMN + 12 * o)
// the hymn as a dance: two of its bars to the bar, twelve eighths
const jig = (line, o = 0) => note(mini(line)).slow(units(line) / 12).transpose(HYMN + 12 * o)

// ROOT 2. THE PUMP: the sidechain. Each kick ducks these orbits (the
// soloists, the choir and reeds, the organ and the wind, the saws) by a
// little more than half, and they are back in under a fifth of a second.
// parents: none
const PUMPED = "3:4:5:7"
// a dotted eighth at this tempo, in seconds: the echo's length
const DOTTED = .3516

// ROOT 3. THE SEVEN (THE RHYTHM, above). E(k,12) for the count; the
// bell itself, E(7,12) turned nine steps: x.x.xx.x.x.x; and the same
// seven over sixteen for straight time.
// parents: none
const SEVEN_IN_TWELVE = [7, 12, 9]
const count = (k) => pure(true).euclid(k, 12)
const sevenInTwelve = pure(true).euclidRot(...SEVEN_IN_TWELVE)
const sevenInSixteen = pure(true).euclid(7, 16)
const fiveInTwelve = pure(true).euclid(5, 12)

// ROOT 4. THE NAME (above): the household's telegraph, as in "Ad te
// levavi" and its parents, here with a dot one step of twelve.
// parents: none (it is the household's)
const CODE = { A: '.-', E: '.', H: '....', M: '--', O: '---', R: '.-.', S: '...', U: '..-', Y: '-.--' }
const morse = (text) => text.split(' ').map((word) =>
  word.split('').map((ch) =>
    CODE[ch].split('').map((sign) => (sign === '.' ? 'x' : 'x@3')).join(' ~ ')
  ).join(' ~@3 ')
).join(' ~@7 ') + ' ~@7'
const MARY = morse('MARY')     // 48 steps: four bars of twelve
const HOUSE = morse('HOUSE')   // 50 steps: it does not fit
// a word as a rhythm, so many steps to the bar; and its dots alone, and its dashes alone
const spell = (talea, per = 12) => mini(talea).slow(units(talea) / per)
const dots = (talea) => talea.split(' ').map((t) => (t === 'x@3' ? '~@3' : t)).join(' ')
const dashes = (talea) => talea.split(' ').map((t) => (t === 'x' ? '~' : t)).join(' ')

// ---------------- PARENTS
// from ad-te-levavi.strudel.js (which has it from whether-the-cloud):
// "Rorate caeli desuper, et nubes pluant justum", the refrain of the
// Advent prose, quoted as written, in its two halves (sha256
// 1172fda2cfe0 and fceb05a531d9). Eight bars.
const RORATE = 'bb3@3 c4 d4 d4@3 g4@4 f4@3 f4 eb4@2 d4@3 d4@3 c4@4 ~@4 ' +
               'd4@3 eb4@3 d4@3 c4 bb3 a3@3 bb3 a3 g3@8 ~@8'
// from ad-te-levavi.strudel.js: the household's hook, "Viri Galilaei",
// quoted as written (sha256 fd123dbc28e8). Two bars.
const VIRI = 'g3@2 g3@2 g3 c4 b3 c4@2 d4 c4 e4 d4 d4@3'
// from populus-sion.strudel.js: Handel's "Comfort ye, comfort ye my
// people", the tenor's first four bars (sha256 375676ca79aa). Handel,
// Messiah; Mutopia Project, CC BY 3.0 (THE SOURCES).
const COMFORT = 'b3@3 a3 ab3@4 ~@8 ~@8 e4@14 f#4 ab4 b3@4 a3@3 ab3 ab3 f#3 e3@2 ~@4 ~@8'
// from gaudete.strudel.js: last Sunday's gradual, "Qui sedes, Domine,
// super Cherubim, excita potentiam tuam, et veni" (sha256 bd4ec61473fc).
// Sixteen bars; the first eight are sung.
const QUI_SEDES = 'a3@2 c4 d4 d4 d4 c4 d4 a3 c4 b3 a3 c4 d4 f4 e4 d4 d4@2 d4 e4 d4 d4@3 ~@7 e4 g4 g4 e4 e4 a3 a3 c4 b3 c4@2 d4 e4 d4 c4 c4 a3 c4 b3 c4 d4 c4 b3 g3@2 ~@7 g3 a3 a3@2 a3 g3 a3 f3@2 f3 g3 f3@2 d3 g3 g3@2 g3 f3 g3 a3 d3@2 ~ g3 f3 g3 a3 c4 c4 c4 a3 g3 f3 f3 d3 f3 a3 f3 g3 g3@2 g3 a3 bb3 g3 f3 f3 d3 f3 e3 f3 g3 c4 a3 g3@2 ~@7'

// ---------------- THE O ANTIPHONS (mode II), each to its first bar line
const O_SAPIENTIA = 'c3 f3 f3 e3 f3 e3 d3@2 e3 d3 c3 d3 d3@2 d3@2 d3@2 d3 e3 d3@2 d3@2 e3@2 d3@2 e3 f3 d3 e3 d3@2 c3@3 ~@3'   // O Sapientia, quae ex ore Altissimi prodisti (five bars)
const O_ADONAI = 'c3 f3 f3 e3 f3 d3 e3 d3 c3 d3 d3@2 d3@2 d3@2 e3@2 f3 d3 e3@2 d3@2 c3@3 ~@5'         // O Adonai, et Dux domus Israel
const O_RADIX = 'c3 f3 f3 e3 f3 d3 e3 d3 c3 d3 d3@2 d3@2 d3 e3 d3@2 e3@2 d3@2 e3 f3 d3 e3 d3@2 c3@3 ~'           // O Radix Iesse, qui stas in signum populorum
const O_CLAVIS = 'c3 f3 f3 e3 f3 d3 e3 d3 c3 d3 d3@2 d3@2 d3 e3 d3@2 e3@2 f3 d3 e3@2 d3@2 c3@3 ~@3'         // O Clavis David, et sceptrum domus Israel
const O_ORIENS = 'c3 f3 f3 e3 f3 d3 e3 d3 c3 d3 d3@2 d3 e3 d3@2 d3@2 e3 f3 d3 e3 d3@2 c3@3 ~@5'         // O Oriens, splendor lucis aeternae
const O_REX = 'c3 f3 f3 e3 f3 d3 e3 d3 c3 d3 d3@2 d3@2 d3@2 d3@2 d3@2 d3@2 e3 f3 d3 e3 d3@2 c3@3 ~'               // O Rex gentium, et desideratus earum
const O_EMMANUEL = 'c3 f3 f3 e3 f3 d3 e3 d3 c3 d3 d3@2 e3@2 d3@2 d3@2 e3 f3 d3 e3 d3@2 c3@3 ~@5'     // O Emmanuel, Rex et legifer noster
const SEVEN = [O_SAPIENTIA, O_ADONAI, O_RADIX, O_CLAVIS, O_ORIENS, O_REX, O_EMMANUEL]
// "veni ad redimendum nos in brachio extento" (O Adonai). Four bars.
const VENI_ADONAI = 'c3 f3 e3@2 f3@2 f3 e3 d3@2 e3 d3 c3 d3 d3@2 c3 a2 c3@2 d3@2 f3 e3 c3@2 e3 e3 d3@3 ~'

// ---------------- THE PROPERS
// The introit, mode I: "aperiatur terra, et germinet Salvatorem". Six bars.
const APERIATUR = 'f3@2 g3@2 a3@2 a3 b3 c4 g3@2 f3 g3 f3 d3 d3@3 ~@6 d3 f3 e3 f3 g3 g3@2 f3 g3 f3 d3 d3 e3 f3 c3 e3 d3 d3 e3 d3 d3@3 ~'
// The offertory, mode VIII: "Ave Maria, gratia plena" (nine bars);
// "Dominus tecum" (six).
const AVE_A = 'f3 g3 a3 g3 a3 f3 a3 f3 g3 f3 e3 d3 e3 f3 g3 a3 f3 a3 f3 g3 a3 g3@3 a3@2 c4 c4 c4 c4 c4 a3 g3 f3 g3 a3 c4 a3 f3 g3 g3@3 ~@5 g3 d3 f3 e3 f3 d3 d3 e3 f3 g3 f3 g3 g3@2 g3 a3 a3 g3 g3@3 ~@3'
const AVE_B = 'c4 b3 a3 d4 c4 b3 c4 a3 b3 g3 a3 b3 c4 g3 c4 b3 a3 d4 c4 b3 c4 a3 b3 g3 a3 b3 c4 g3 f3 g3 g3@2 g3 g3 g3 a3 g3 f3 g3 d3 g3 c4 a3 b3 a3 g3@2 ~'
// The communion, mode I: "Ecce virgo concipiet, et pariet filium" (six
// bars); "et vocabitur nomen ejus Emmanuel" (five).
const ECCE_A = 'd3@2 d3 f3 e3 f3 g3 d3@2 c3 e3 g3 a3 g3 f3 f3 e3 f3 d3@2 ~@4 d3 e3 g3 a3 c4 c4 d4 a3 g3 a3 a3@2 a3@2 a3 b3 c4 a3 a3@3 ~@3'
const ECCE_B = 'a3 g3 c4 c4 a3 g3 bb3 a3 bb3 g3 a3 bb3 a3 f3 e3 f3@2 g3 a3 bb3 a3 g3 a3 g3 f3 g3 e3 e3 d3 d3 e3 f3 g3 a3 f3 e3 d3 d3@3'
// "Veni, veni, Emmanuel", mode I, its refrain: "Gaude, gaude, Emmanuel
// nascetur pro te, Israel". Five bars.
const GAUDE = 'c4@2 c4@2 a3@2 a3@2 a3@2 g3 b3 a3 g3@2 f3@2 g3@2 a3@2 f3@2 d3@2 f3@2 g3 e3 d3 c3@2 d3@3 ~@5'

// ---------------- THE HYMN: VENEZ, DIVIN MESSIE, and our harmony
// The tune's two strains, six eighths to its bar, eight bars each: A
// closed, AU with the upbeat to what follows, and B, which ends on the
// upbeat back. Under each: the alto, the tenor and the bass that the
// rule gives (THE HARMONY), and the three together as chords.
const STRAIN = {
  A: {
    S: 'bb4@2 c5 d5@2 d5 eb5@3 d5@2 c5 bb4@2 a4 g4@2 c5 bb4 a4 g4 f4@2 f4 bb4@2 c5 d5@2 d5 eb5@3 d5@2 f5 d5@2 d5 c5 bb4 c5 bb4@5 ~',
    SU: 'bb4@2 c5 d5@2 d5 eb5@3 d5@2 c5 bb4@2 a4 g4@2 c5 bb4 a4 g4 f4@2 f4 bb4@2 c5 d5@2 d5 eb5@3 d5@2 f5 d5@2 d5 c5 bb4 c5 bb4@5 f4',
    A: 'g4@3 bb4@3 c5@3 bb4@3 g4@3 d4@3 d4@3 c4@3 g4@3 bb4@3 c5@3 bb4@3 bb4@3 a4@3 g4@3 g4@3',
    T: 'd4@3 f4@3 g4@3 f4@3 d4@3 bb3@3 bb3@3 a3@3 d4@3 f4@3 g4@3 f4@3 g4@3 f4@3 d4@3 d4@3',
    B: 'g2@3 bb2@3 c3@3 bb2@3 g2@3 g2@3 g2@3 f2@3 g2@3 bb2@3 c3@3 bb2@3 g2@3 f2@3 g2@3 g2@3',
    CH: '[g3,d4,g4]@3 [bb3,f4,bb4]@3 [c4,g4,c5]@3 [bb3,f4,bb4]@3 [g3,d4,g4]@3 [g3,bb3,d4]@3 [g3,bb3,d4]@3 [f3,a3,c4]@3 [g3,d4,g4]@3 [bb3,f4,bb4]@3 [c4,g4,c5]@3 [bb3,f4,bb4]@3 [g3,g4,bb4]@3 [f3,f4,a4]@3 [g3,d4,g4]@3 [g3,d4,g4]@3',
  },
  B: {
    S: 'c5@3 bb4@2 a4 bb4@6 c5@3 bb4@2 a4 bb4@2 bb4 eb5@2 d5 c5@2 f5 eb5@2 d5 c5@2 f5 eb5@2 d5 c5@2 bb4 a4@2 bb4 c5@3 ~@2 f4',
    SU: 'c5@3 bb4@2 a4 bb4@6 c5@3 bb4@2 a4 bb4@2 bb4 eb5@2 d5 c5@2 f5 eb5@2 d5 c5@2 f5 eb5@2 d5 c5@2 bb4 a4@2 bb4 c5@3 ~@2 f4',
    A: 'a4@3 g4@3 g4@3 g4@3 a4@3 g4@3 g4@3 bb4@3 a4@3 bb4@3 a4@3 bb4@3 a4@3 f4@3 a4@3 a4@3',
    T: 'f4@3 d4@3 d4@3 d4@3 f4@3 d4@3 d4@3 g4@3 f4@3 g4@3 f4@3 g4@3 f4@3 c4@3 f4@3 f4@3',
    B: 'f2@3 g2@3 g2@3 g2@3 f2@3 g2@3 g2@3 eb2@3 f2@3 eb2@3 f2@3 eb2@3 f2@3 f2@3 f2@3 f2@3',
    CH: '[f3,f4,a4]@3 [g3,d4,g4]@3 [g3,d4,g4]@3 [g3,d4,g4]@3 [f3,f4,a4]@3 [g3,d4,g4]@3 [g3,d4,g4]@3 [eb3,g4,bb4]@3 [f3,f4,a4]@3 [eb3,g4,bb4]@3 [f3,f4,a4]@3 [eb3,g4,bb4]@3 [f3,f4,a4]@3 [f3,c4,f4]@3 [f3,f4,a4]@3 [f3,f4,a4]@3',
  },
}


// ---------------- THE VOICES
// parents: none
const cantor = (p, g = .42) => p.s('gm_voice_oohs').attack(.04).release(.5).gain(g).room(.6).roomsize(5).orbit(3)
const herald = (p, g = .44) => p.s('gm_french_horn').attack(.03).release(.4).gain(g).room(.5).roomsize(5).orbit(3)
const choir = (p, g = .34) => p.s('gm_choir_aahs').attack(.05).release(.5).gain(g).room(.6).roomsize(5).orbit(4)
const reeds = (p, g = .12) => p.s('gm_church_organ').lpf(1300).attack(.05).release(.6).gain(g).room(.6).roomsize(5).orbit(4)
const organ = (p, g = .1) => p.s('gm_church_organ').lpf(2600).attack(.04).release(.8).gain(g).room(.7).roomsize(7).orbit(5)
const celesta = (p, g = .24) => p.s('gm_celesta').gain(g).room(.6).delay(.3).delaytime(DOTTED).delayfeedback(.35).orbit(6)
const harp = (p, g = .12) => p.s('gm_orchestral_harp').gain(g).room(.6).delay(.3).delaytime(DOTTED).delayfeedback(.35).orbit(6)
const pluck = (p, g = .2) => p.s('sawtooth').attack(.003).decay(.16).sustain(0).release(.1)
  .lpf(3200).lpenv(3).lpd(.14).gain(g).room(.6).delay(.3).delaytime(DOTTED).delayfeedback(.35).orbit(6)
const bells = (p, g = .24) => p.s('gm_tubular_bells').gain(g).room(.8).roomsize(8).orbit(6)

// THE SAWS, from the leaping mix: five detuned saws to a note. As a
// lead; as stabs, on whatever rhythm they are given; as a pad, held.
// parents: Populus Sion (the leaping mix)
const saws = (p) => p.s('supersaw').unison(5).detune(.2).spread(.8).room(.45).roomsize(4).orbit(7)
const lead = (p, g = .22) => saws(p).attack(.01).decay(.2).sustain(.7).release(.2).lpf(6500).gain(g)
const stabs = (p, on, g = .22) => saws(p.struct(on)).attack(.004).decay(.14).sustain(.1).release(.08)
  .lpf(2600).lpenv(2).lpd(.12).gain(g)
const pad = (p, cut = 1800, g = .14) => saws(p).attack(.3).release(.6).lpf(cut).gain(g)
// the stabs that spell a word: they hold as long as its signs do
const named = (p, talea, g = .17) => saws(p.struct(spell(talea))).attack(.004).decay(.1).sustain(.7).release(.06)
  .lpf(2800).lpenv(2).lpd(.1).gain(g)
// the telegraph's tone, on the final's fifth
const tone = (talea, per = 12, g = .1) => note("f5").struct(spell(talea, per)).s('sine').attack(.006).release(.05)
  .gain(g).room(.5).roomsize(4).delay(.15).delaytime(DOTTED).delayfeedback(.2).pan(.38).orbit(6)
const OPEN = note("[a#1,f2,a#2]")          // the open fifth on the final
const FIFTHS = note("[a#2,f3,a#3]")

// ---------------- THE FLOOR
// parents: none
const kick = (g = 1) => s("bd*4").bank('RolandTR909').gain(.95 * g).shape(.18).orbit(1)
  .duckorbit(PUMPED).duckdepth(.55).duckattack(.18)
// the shaker, in twelves and in sixteens
const twelves = (g = 1) => s("hh*12").bank('RolandTR909').gain("[.22 .08 .14]*4").velocity(g)
  .hpf(7000).pan(sine.fast(2).range(.4, .6)).orbit(1)
const sixteens = (g = 1) => s("hh*16").bank('RolandTR909').gain("[.24 .1 .17 .1]*4").velocity(g)
  .hpf(7000).pan(sine.fast(2).range(.4, .6)).orbit(1)
// a clap on two and four; in twelve, an open hat on the last of each three
const hands = (g = 1) => s("~ cp ~ cp").bank('RolandTR909').gain(.5 * g).room(.3).roomsize(2).orbit(1)
const lift12 = (g = 1) => s("[~ ~ oh]*4").bank('RolandTR909').gain(.24 * g).release(.07).hpf(5000).orbit(1)
const lift16 = (g = 1) => s("[~ oh]*4").bank('RolandTR909').gain(.26 * g).release(.07).hpf(5000).orbit(1)
const ride = (g = 1) => s("rd*4").bank('RolandTR909').gain(.1 * g).hpf(6000).orbit(1)
// the downbeat of a drop
const drop = stack(
  s("cr").bank('RolandTR909').gain(.45).room(.3).roomsize(2),
  s("bd").bank('RolandTR909').speed(.4).lpf(200).gain(.9),
).orbit(1)
// a roll that doubles, over b bars
const roll = (pat, b) => s(pat).bank('RolandTR909').gain(saw.slow(b).range(.1, .5)).hpf(400)
  .room(.3).roomsize(2).orbit(1)
// the bass. In twelve: the two eighths after each kick, and a sine on
// the last of them. In sixteen: the three sixteenths after each kick.
// It takes any line and plays its note of the moment.
const bass12 = (p, g = 1, cut = 700) => stack(
  p.struct("[~ x x]*4").s('sawtooth').attack(.004).decay(.12).sustain(.2).release(.04)
    .lpf(cut).lpq(6).lpenv(3).lpd(.1).shape(.25).gain(.3 * g),
  p.struct("[~ ~ x]*4").s('sine').attack(.004).decay(.18).sustain(.7).release(.06).lpf(200).gain(.5 * g),
).orbit(2)
const bass16 = (p, g = 1, cut = 700) => stack(
  p.struct("[~ x x x]*4").s('sawtooth').attack(.004).decay(.11).sustain(.2).release(.04)
    .lpf(cut).lpq(6).lpenv(3).lpd(.1).shape(.25).gain(.3 * g),
  p.struct("[~ x]*4").s('sine').attack(.004).decay(.18).sustain(.7).release(.06).lpf(200).gain(.5 * g),
).orbit(2)
// a line sung at the bottom
const low = (p, g = .3) => stack(
  p.s('sawtooth').lpf(700).lpq(4).attack(.01).decay(.3).sustain(.6).release(.15).gain(g),
  p.s('sine').attack(.01).release(.15).lpf(200).gain(g * 1.3),
).orbit(2)

// ---------------- THE BELL AND THE DANCE
// parents: THE SEVEN
// The bell: an agogo, two pitches, the higher on the downbeat.
const bell = (on, g = 1) => note("<[a#5 f5 f5 a#5 f5 f5 f5]>").s('gm_agogo').struct(on)
  .gain(.3 * g).room(.3).pan(.6).orbit(9)
const struck = (on, g = 1) => note("f5").s('gm_agogo').struct(on).gain(.3 * g).room(.3).pan(.6).orbit(9)
// David's dance: two hand drums on five in twelve, the final and its fifth
const dance = (g = 1) => note("a#2 f3 a#2 a#2 f3").s('gm_melodic_tom').struct(fiveInTwelve).gain(.3)
  .velocity(g).room(.25).pan(.4).orbit(9)
// the same dance in straight time: three, three and two, twice
const dance16 = (g = 1) => note("a#2 ~ ~ a#2 ~ ~ f3 ~ a#2 ~ ~ f3 ~ ~ a#2 f3").s('gm_melodic_tom').gain(.3)
  .velocity(g).room(.25).pan(.4).orbit(9)
// the block of wood: David's hammer, tapping a word, a high tap for a
// dot and a low one for a dash; and at the end, a knock at a door
const hammer = (talea, g = 1) => stack(
  note("a#4").struct(spell(dots(talea))), note("a#3").struct(spell(dashes(talea))),
).s('gm_woodblock').gain(.26).velocity(g).room(.3).pan(.62).orbit(9)
const knock = note("a#3 a#3 a#3 ~ ~ ~ ~ ~").s('gm_woodblock').gain(.34).room(.5).roomsize(4).orbit(9)

// ---------------- THE TENT
// parents: none
// The wind in the cloth; the same wind, rising over b bars, is every riser.
const wind = (g = 1) => s("pink*4").attack(.2).release(.5).lpf(sine.slow(7).range(300, 1600)).hpf(120)
  .gain(.1 * g).room(.7).roomsize(7).pan(sine.slow(5).range(.3, .7)).orbit(5)
const rising = (b, g = 1) => s("pink*8").hpf(saw.slow(b).range(300, 5000)).lpf(9000)
  .gain(saw.slow(b).range(.02, .2)).velocity(g).room(.7).roomsize(7).orbit(5)
// the cloud that overshadows
const cloud = (g = 1) => pad(note("[a#2,f3,a#3,c#4]"), sine.slow(16).range(500, 2800), .12 * g)
// the dew: five in sixteen, turned a step every bar
const dew = (g = 1) => note("<a#5 f6 c#6 g#6 d#6 f5 c#7 a#6 g#5 d#7>*5").s('gm_celesta')
  .struct(pure(true).euclidRot(5, 16, "<0 3 6 9 12 15 2 5>"))
  .gain(.16 * g).room(.8).roomsize(6).delay(.4).delaytime(DOTTED).delayfeedback(.5)
  .pan(sine.fast(1.3).range(.2, .8)).orbit(6)

// ---------------- THE HEARTS, from the leaping mix
// The mother's: 64 to the minute, two to the bar, every second kick;
// lub, and dub three tenths of a second after. The child's: three to
// each of hers, six to the bar, the hymn's six; k times that when he
// leaps.
// parents: Populus Sion (the leaping mix)
const mother = (g = 1) => stack(
  s("bd*2").bank('RolandTR808').end(.3).lpf(140).gain(.6 * g),
  s("bd*2").bank('RolandTR808').end(.25).speed(1.25).lpf(190).gain(.34 * g).late(.16),
).orbit(8)
const child = (g = 1, k = 1) => s("bd*6").fast(k).bank('RolandTR808').end(.1).speed(2.2).hpf(110).lpf(650)
  .gain(.15 * g).orbit(8)

// ---------------- THE HYMN, danced
// The tune on the saws and (when asked) the choir, with the alto and
// tenor; the chords as stabs that spell MARY, once to each strain; the
// bass where the rule put it, on the floor's bass.
// parents: THE HYMN, THE SEVEN, THE NAME
const tune = (P, last) => (last ? P.S : P.SU)
const danced = (P, last, sung) => stack(
  lead(jig(tune(P, last), -1), .2),
  pluck(jig(tune(P, last), 0), .1),
  sung ? stack(choir(jig(tune(P, last), -1), .3), choir(jig(P.A, -1), .18).pan(.4), choir(jig(P.T, -1), .18).pan(.6)) : silence,
  named(jig(P.CH, -1), MARY),
  bass12(jig(P.B, -1)),
)

// ============================================================
// THE SECTIONS
// ============================================================

// I. SEVEN PILLARS (29 bars). The build. The wind in the tent, over the
// open fifth, its filter opening the whole way. The seven O antiphons,
// a single voice and the choir by turns; and with each the bell takes
// one more stroke. The kick with the third, far off and coming nearer;
// the shaker with the fourth; the hand drums with the fifth; a roll
// under the seventh, and the last bar without the kick. For the first
// nine bars David's hammer taps HOUSE, twice and a little more, each
// time two steps later in the bar, and fainter.
// parents: THE O ANTIPHONS, THE SEVEN, THE NAME, THE BELL AND THE DANCE, THE FLOOR, THE TENT
const station = (k) => {
  const p = sing(SEVEN[k], ON_D)
  if (k === 6) return stack(choir(p.transpose(12), .3), cantor(p, .3), lead(p.transpose(12), .1))
  return k % 2 ? stack(choir(p.transpose(12), .3), reeds(p, .09)) : stack(cantor(p), pluck(p.transpose(12), .1))
}
const secPILLARS = stack(
  wind(1.2),
  pad(OPEN, saw.slow(29).range(350, 2600), .1),
  arrange([5, station(0)], [4, station(1)], [4, station(2)], [4, station(3)], [4, station(4)], [4, station(5)],
    [4, station(6)]),
  arrange([5, struck(count(1))], [4, struck(count(2))], [4, struck(count(3))], [4, struck(count(4))],
    [4, struck(count(5))], [4, struck(count(6))], [4, bell(sevenInTwelve)]),
  arrange([9, hammer(HOUSE, saw.slow(9).range(1, .25))], [20, silence]),
  arrange([9, silence], [19, kick(.9).lpf(saw.slow(19).range(90, 4000))], [1, silence]),
  arrange([13, silence], [16, twelves(saw.slow(16).range(.4, 1))]),
  arrange([17, silence], [12, dance(saw.slow(12).range(.4, 1))]),
  arrange([21, silence], [8, roll("sd*<3 3 6 6 6 12 12 24>", 8)]),
  arrange([21, silence], [8, rising(8)]),
)

// II. DAVID DANCES (16 bars). The first drop. The kick, the whole bell,
// the hand drums, the shaker, the claps. The hymn as a dance: the first
// strain twice, on the saws; then the middle strain and the first
// again, with the choir.
// parents: THE HYMN, THE SEVEN, THE BELL AND THE DANCE, THE FLOOR
const whole = (g = 1) => stack(kick(), bell(sevenInTwelve, g), dance(g), twelves(g), hands(g), lift12(g))
const secDANCES = stack(
  arrange([1, drop], [7, silence], [1, drop], [7, silence]),
  whole(),
  arrange([8, silence], [8, ride()]),
  arrange([4, danced(STRAIN.A, false, false)], [4, danced(STRAIN.A, false, false)],
    [4, danced(STRAIN.B, false, true)], [4, danced(STRAIN.A, true, true)]),
)

// III. OVERSHADOWED (16 bars). The floor is gone. The cloud; the
// angel's greeting on a single voice; at "Dominus tecum" the choir
// joins her and a heart begins, and then the child's, six to the bar.
// In the last four bars the babe leaps: his heart doubles, the hand
// drums come back, and the roll and the wind rise under them. From the
// fifth bar, when "Maria" has been sung, the telegraph's tone says MARY,
// three times.
// parents: THE PROPERS, THE NAME, THE TENT, THE HEARTS, THE BELL AND THE DANCE
const secOVERSHADOWED = stack(
  pad(OPEN, 900, .08), cloud(),
  arrange([9, cantor(sing(AVE_A, ON_G))],
    [6, stack(cantor(sing(AVE_B, ON_G)), choir(sing(AVE_B, ON_G), .16))], [1, silence]),
  arrange([4, silence], [12, tone(MARY)]),
  arrange([9, silence], [7, mother()]),
  arrange([10, silence], [2, child()], [4, child(1.7, 2)]),
  arrange([12, silence], [4, stack(roll("sd*<4 8 16 32>", 4), rising(4), dance16(saw.slow(4).range(.3, 1)),
    kick(.8).lpf(saw.slow(4).range(100, 3000)))]),
)

// IV. THE ARK COMES UP (16 bars). The second drop, in straight time:
// the bell has seven in sixteen. Last Sunday's gradual, "Qui sedes,
// Domine, super Cherubim", is sung at the bottom: he that sits upon the
// cherubim is the bass. At the ninth bar the communion over it, "Ecce
// virgo concipiet, et pariet filium", on the choir and the saws.
// parents: PARENTS, THE PROPERS, THE SEVEN, THE BELL AND THE DANCE, THE FLOOR
const secARK = stack(
  arrange([1, drop], [7, silence], [1, drop], [7, silence]),
  arrange([14, stack(kick(), sixteens(), hands(), lift16(), dance16())], [2, stack(kick(), sixteens(.6))]),
  struck(sevenInSixteen),
  low(sing(QUI_SEDES, ON_G - 12), .3),
  stabs(FIFTHS, pure(true).euclidRot(3, 8, 1), .16),
  arrange([8, pluck(sing(QUI_SEDES, ON_G + 12), .1)],
    [6, stack(choir(sing(ECCE_A, ON_D + 12), .3), lead(sing(ECCE_A, ON_D + 12), .16))], [2, silence]),
  arrange([14, silence], [2, stack(roll("sd*<8 16>", 2), rising(2, .7))]),
)

// V. RORATE (24 bars). The burned house: nothing but the wind and the
// bare final, and one voice singing the Rorate. Then the dew, five in
// sixteen; the choir takes the Rorate, and under it, on the horn,
// "Comfort ye". Then "aperiatur terra, et germinet Salvatorem": the
// last build. A harp grows out of the ground; the kick comes nearer;
// the bell counts again from one, a stroke a bar, to seven.
// parents: PARENTS, THE PROPERS, THE SEVEN, THE TENT, THE FLOOR
const secRORATE = stack(
  wind(1.2),
  arrange([8, pad(OPEN, 500, .07)], [16, pad(OPEN, saw.slow(16).range(500, 3200), .1)]),
  arrange(
    [8, cantor(sing(RORATE, ON_G), .46)],
    [8, stack(choir(sing(RORATE, ON_G), .3), reeds(sing(RORATE, ON_G - 12), .09), herald(broad(COMFORT, HANDEL), .3))],
    [6, stack(choir(sing(APERIATUR, ON_D + 12), .3), lead(sing(APERIATUR, ON_D + 12), .12))],
    [2, silence],
  ),
  arrange([8, silence], [16, dew()]),
  arrange([16, silence], [8, harp(note("a#2 f3 a#3 c#4 f4 a#4 c#5 f5").fast(2), saw.slow(8).range(.03, .22))]),
  arrange([16, silence], [7, kick(.9).lpf(saw.slow(7).range(90, 4000))], [1, silence]),
  arrange([16, silence], [1, struck(count(1))], [1, struck(count(2))], [1, struck(count(3))], [1, struck(count(4))],
    [1, struck(count(5))], [1, struck(count(6))], [1, bell(sevenInTwelve)], [1, silence]),
  arrange([16, silence], [8, stack(roll("sd*<3 3 6 6 6 12 12 24>", 8), rising(8))]),
)

// VI. COME TO EARTH (24 bars). The third drop. The hymn, whole: first
// strain, middle strain, first strain, on the saws; and again, with the
// choir in four parts on top, the ride, and the organ.
// parents: THE HYMN, THE SEVEN, THE BELL AND THE DANCE, THE FLOOR
const secEARTH = stack(
  arrange([1, drop], [11, silence], [1, drop], [11, silence]),
  whole(),
  arrange([12, silence], [12, ride()]),
  arrange(
    [4, danced(STRAIN.A, false, false)], [4, danced(STRAIN.B, false, false)], [4, danced(STRAIN.A, false, false)],
    [4, danced(STRAIN.A, false, true)], [4, danced(STRAIN.B, false, true)], [4, danced(STRAIN.A, true, true)],
  ),
  arrange([12, silence], [12, organ(jig(STRAIN.A.CH, -1).struct("x*4"), .05)]),
)

// VII. NO TEMPLE THEREIN (22 bars). "Gaude! Gaude!" in straight time,
// seven in sixteen, on the choir, the saws and the bells, five bars.
// Then the hymn's first strain in six, on one voice over the choir, and
// the bell gives its strokes back, one a bar, seven to none, while the
// kick sinks; under it the tone says MARY once more, at half the speed.
// "Et vocabitur nomen ejus Emmanuel"; two hearts; the hook; and the
// block of wood knocks three times.
// parents: THE PROPERS, THE HYMN, PARENTS, THE SEVEN, THE HEARTS, THE FLOOR, THE BELL AND THE DANCE
const secNOTEMPLE = stack(
  arrange([1, drop], [21, silence]),
  arrange([5, stack(kick(), sixteens(), hands(), lift16(), dance16(), struck(sevenInSixteen),
    bass16(note("a#1")), stabs(FIFTHS, pure(true).euclidRot(3, 8, 1), .16))], [17, silence]),
  arrange([5, stack(choir(sing(GAUDE, ON_D), .32), lead(sing(GAUDE, ON_D + 12), .16), bells(sing(GAUDE, ON_D + 12), .14))],
    [17, silence]),
  arrange([5, silence], [8, stack(
    cantor(hymn(STRAIN.A.S, -1), .44),
    choir(hymn(STRAIN.A.A, -1), .18).pan(.4), choir(hymn(STRAIN.A.T, -1), .18).pan(.6), choir(hymn(STRAIN.A.B, 0), .2),
    s("bd*4").bank('RolandTR909').gain(saw.slow(8).range(.85, .15)).lpf(saw.slow(8).range(3000, 160)).orbit(1),
    arrange([1, bell(sevenInTwelve)], [1, struck(count(6))], [1, struck(count(5))], [1, struck(count(4))],
      [1, struck(count(3))], [1, struck(count(2))], [1, struck(count(1))], [1, silence]),
    arrange([4, twelves(.7)], [4, silence]),
    tone(MARY, 6, .08),
  )], [9, silence]),
  arrange([13, silence], [9, pad(OPEN, 900, .09)]),
  arrange([13, silence], [5, cantor(sing(ECCE_B, ON_D))], [2, bells(sing(VIRI, ON_G + 12))], [1, knock], [1, silence]),
  arrange([13, silence], [9, stack(mother(), child())]),
)

// ============================================================
// THE ARRANGEMENT: the player's
// ============================================================
arrange(
  [29, secPILLARS],
  [16, secDANCES],
  [16, secOVERSHADOWED],
  [16, secARK],
  [24, secRORATE],
  [24, secEARTH],
  [22, secNOTEMPLE],
)
