// ============================================================
// POPULUS SION — the highway mix (a draft)
// The Second Sunday of Advent, Year B · G sharp · plainchant, two hymns and Handel, on a road
// 120 BPM · 151 bars · ~5:02, then it loops
// For Strudel (https://strudel.cc): paste, press play (Ctrl+Enter).
// Dedicated to the public domain (CC0 1.0). Handel's lines are read from
// an edition licensed CC BY 3.0, and its credit goes with them (THE
// SOURCES, below).
//
// "The voice of him that crieth in the wilderness, Prepare ye the way
// of the LORD, make straight in the desert a highway for our God.
// Every valley shall be exalted, and every mountain and hill shall be
// made low: and the crooked shall be made straight, and the rough
// places plain" (Isaiah 40:3-4).
//
// This is a road track. Its beat is motorik, the steady straight-ahead
// pulse of 1970s German rock, a beat for driving: the kick on one and
// three and the "and" of three, the snare on two and four, eight hats
// to the bar, and a bass that does not stop. It follows the sections of
// the reflection "A Highway for Our God", in order.
//
// The road is graded as it goes. The gradual, "Ex Sion species decoris
// ejus" (Psalm 50:2), is sung three times, and each time its notes are
// drawn toward its reciting note: whole, then halfway, then all the
// way. Every note below it is raised, every note above it lowered;
// nothing is cut, and the rhythm and the words stay as they were. The
// third time it is one note: the rough places plain. The grading is
// done here, in the code (grade, under ROOTS), not written out, so the
// three passes are visibly one line.
// Handel got there first. Between the passes his tenor sings the
// verse, and he paints it: "exalted" climbs for five bars, "mountain"
// is high and "low" an octave below it, "crooked" goes back
// and forth and "straight" is one long note, and "the rough places" are
// sung on a single pitch.
//
// The rest of the Mass of the day is laid along the road:
//   Comfort ye        the introit, "Populus Sion" (Isaiah 30:19, 30):
//                     "People of Sion, behold, the Lord shall come to
//                     save the nations ... in the joy of your heart";
//                     then "Comfort ye", which opens Messiah
//   Road-work         "Prepare ye the way"; the gradual, graded, with
//                     "Ev'ry valley" between the passes
//   The nursery       "He shall feed his flock like a shepherd ... and
//                     shall gently lead those that are with young"
//                     (Isaiah 40:11): two hearts, the mother's and her
//                     child's, and "Come, thou long-expected Jesus" as
//                     a lullaby: "born a child and yet a King"
//   Water and the     "On Jordan's bank the Baptist's cry"
//   Spirit
//   The forge         "But who may abide the day of his coming? ...
//                     for he is like a refiner's fire, and like fullers'
//                     soap" (Malachi 3:2). Mark opens with Malachi
//                     3:1, and Handel sets the next verse. The anvil
//                     folds the steel, and each fold doubles the
//                     strokes: two, four, eight, sixteen to the bar.
//                     Then the quench.
//   The offering      "that they may offer unto the LORD an offering in
//                     righteousness" (Malachi 3:3): the offertory, "Shew
//                     us thy mercy, O LORD" (Psalm 85:7), with the same
//                     words in two older settings sung against it (THE
//                     PARENTS). The same prayer said again.
//   The roads of      the alleluia, "I was glad when they said unto me,
//   the city          Let us go into the house of the LORD" (Psalm
//                     122:1). "Our feet shall stand within thy gates, O
//                     Jerusalem" (122:2): the kick is the feet. It is
//                     sung twice, the second time at the bottom, as the
//                     city looks from the height of its smallest citizen.
//   Mightier than I   the household's hook, once: he shall come. Then
//                     the communion, "Jerusalem surge" (Baruch 5:5),
//                     "Arise, O Jerusalem", which is also the word to
//                     the paralytic (Mark 2:11). Under it "Comfort ye"
//                     goes round three times and fades as the choir
//                     grows: "He must increase, but I must decrease"
//                     (John 3:30). Then the hymn in full, and at the end
//                     only the road and the two hearts: God travels it
//                     unborn, carried in the flesh he took from Mary.
//
// THE PARENTS. The tracks, like the essays, form a DAG, and a track
// carries its parents in its own material. Last Sunday's track, "Ad te
// levavi", sang Psalm 85:7 as its alleluia verse, "Ostende nobis,
// Domine, misericordiam tuam" (Shew us thy mercy, O LORD), and this
// Sunday's offertory sings the same verse. So in the offering it comes
// back, an octave down, under this week's setting. The household's hook,
// "Viri Galilaei" ("this same Jesus ... shall so come in like manner",
// Acts 1:11), opens the last section as "Ad te levavi" quoted it.
// Each quoted line keeps a short hash of the parent's original
// (sha256 of the quoted text, first 12 hex):
//   ad-te-levavi.strudel.js   OSTENDE   71efa137f913
//   ad-te-levavi.strudel.js   VIRI      fd123dbc28e8
// Vespers II of the same Sunday, still a draft and not yet a track of
// the household, sings the verse as its short responsory, and it is
// sung here too, above the others. Its two halves are quoted as
// written there; they become edges when Vespers joins the household:
//   (not yet a track) vespers-ii.strudel.js   OSTENDE_1   bda191efb05c
//   (not yet a track) vespers-ii.strudel.js   OSTENDE_2   e66562384152
// From Vespers it also takes the hearts, at the same pace: the mother's
// lub and dub three tenths of a second apart, and the child's three to
// each of hers.
// The family moves up by fifths: the cloud in G, then D, A, E, the
// soap in B, "Ad te levavi" on F sharp, Vespers II on C sharp, and this
// on G sharp. The chants stand below as they are written, on G, and
// are sung a semitone up; Handel's E major goes up a major third, his D
// minor down a tritone; STUTTGART is written in G and WINCHESTER NEW in
// C.
//
// THE SOURCES:
//   the propers        Graduale Romanum (1974), from GregoBase (the
//                      Solesmes transcriptions): the introit (mode
//                      VII), the gradual (V), the offertory (III),
//                      the communion (II). On an eighth-note grid: a
//                      syllable on one note is two eighths, the notes
//                      of a neume one each.
//   the alleluia       its notes from The Plainchant Gradual (Palmer and
//                      Burgess, 1965), from GregoBase: the alleluia and
//                      its jubilus only, which are the old notes; the
//                      book's English verse is not used
//   Handel             Messiah (1741): "Comfort ye", "Ev'ry valley" and
//                      "But who may abide", the voice parts only, from
//                      the Mutopia Project's edition, typeset by Nicolas
//                      Sceaux (2009) after Chrysander (1902), licensed
//                      under the Creative Commons Attribution 3.0
//                      licence: https://www.mutopiaproject.org
//   STUTTGART          Psalmodia Sacra (Gotha, 1715), for "Come, thou
//                      long-expected Jesus" (Charles Wesley, 1744); the
//                      four parts as Douglas D. Anderson set them in ABC
//                      and released to the public domain (2005)
//   WINCHESTER NEW     Musikalisches Handbuch (Hamburg, 1690), for "On
//                      Jordan's bank the Baptist's cry" (Charles Coffin,
//                      tr. John Chandler); the four parts from the Open
//                      Hymnal (public domain)
//
// TIMELINE (bar / time):
//   COMFORT         1  0:00  the introit, "Populus Sion"; then "Comfort ye"
//   ROAD-WORK      17  0:32  "Prepare ye the way"; the gradual graded, with "Ev'ry valley"
//                  25  0:48  the gradual, whole; "Ev'ry valley ... exalted"
//                  41  1:20  the gradual, halfway; "made low"
//                  49  1:36  the gradual, level; "the rough places plain"
//   THE NURSERY    61  2:00  two hearts; STUTTGART as a lullaby
//   WATER          77  2:32  WINCHESTER NEW over running water, twice
//   THE FORGE      93  3:04  "But who may abide"; the refiner's fire; the folds; the quench
//   THE OFFERING  109  3:36  the offertory, with last Sunday's two settings
//   THE CITY      117  3:52  the alleluia, high and then low
//   MIGHTIER      127  4:12  the hook; "Jerusalem surge" over "Comfort ye", fading;
//                 140  4:38  STUTTGART in full
//                 148  4:54  the road and the two hearts
// No text-to-speech: nothing is said, everything is sung or played.
// ============================================================

setcpm(120/4) // one cycle = one bar = two seconds

// ============================================================
// ORBITS: 1 the road · 2 the bass · 3 the soloists · 4 the choir and
//         reeds · 5 the organ and strings · 6 bells, harp and anvil ·
//         7 the hearts
// ============================================================

// ---------------- ROOTS

// ROOT 1. THE NOTES, and the two grids they are written on.
// parents: none
const UP = 1        // the chants and the parents' lines are written on G
const HANDEL = 4    // "Comfort ye" and "Ev'ry valley" are in E major
const MINOR = -6    // "But who may abide" is in D minor
const STUTT = 1     // STUTTGART is written in G
const WINCH = -4    // WINCHESTER NEW is written in C
// how many units a line holds
const units = (line) => line.split(' ').reduce((k, t) => k + (t.includes('@') ? +t.split('@')[1] : 1), 0)
// a chant, eight eighths to the bar
const sing = (line) => note(mini(line)).slow(units(line) / 8).transpose(UP)
// Handel and the hymns, sixteen sixteenths to the bar
const play = (line, t) => note(mini(line)).slow(units(line) / 16).transpose(t)
// the same at half speed
const broad = (line, t) => note(mini(line)).slow(units(line) / 8).transpose(t)

// ROOT 2. THE GRADING. Every note of a line is drawn toward a home note
// by the factor k: at 1 the line is as written, at 0 it is all one
// note. A note that falls between the white keys goes on toward home.
// Rests and lengths are untouched.
// parents: none
const PITCH = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }
const WHITE = [0, 2, 4, 5, 7, 9, 11]
const LETTER = ['c', '', 'd', '', 'e', 'f', '', 'g', '', 'a', '', 'b']
const midiOf = (n) => 12 * (+n[n.length - 1] + 1) + PITCH[n[0]] + (n.length === 3 ? (n[1] === '#' ? 1 : -1) : 0)
const grade = (line, k, home) => line.split(' ').map((t) => {
  const [n, d] = t.split('@')
  if (n === '~') return t
  const h = midiOf(home)
  let m = Math.round(h + k * (midiOf(n) - h))
  while (!WHITE.includes(m % 12)) m += m < h ? 1 : -1
  return LETTER[m % 12] + (Math.floor(m / 12) - 1) + (d ? '@' + d : '')
}).join(' ')

// ---------------- PARENTS
// from ad-te-levavi.strudel.js: its alleluia verse, "Ostende nobis,
// Domine, misericordiam tuam: et salutare tuum da nobis" (Psalm 85:7),
// mode VIII, quoted as written (sha256 71efa137f913). Eight bars.
const OSTENDE = 'c4@2 c4 b3 d4 c4 c4@2 c4 c4 c4@3 ~@3 b3 c4 d4 c4 a3 c4 a3 b3 c4 c4@2 c4@3 ~@2 c4@2 c4@2 c4 a3 c4 e4 d4 c4@2 b3 c4 a3 g3 b3 c4 b3 g3 a3 bb3 a3 f3 a3 c4 a3 g3 a3 g3 g3@3'
// from ad-te-levavi.strudel.js: the household's hook, "Viri Galilaei",
// quoted as written (sha256 fd123dbc28e8). Two bars.
const VIRI = 'g3@2 g3@2 g3 c4 b3 c4@2 d4 c4 e4 d4 d4@3'
// from vespers-ii.strudel.js (a draft): the short responsory, "Ostende
// nobis, Domine, * misericordiam tuam", in its two halves, quoted as
// written (sha256 bda191efb05c and e66562384152). Three bars each.
const OSTENDE_1 = 'e3@2 e3@2 e3@2 e3@2 f3 d3 e3@2 f3@2 g3@3 ~@7'
const OSTENDE_2 = 'g3@2 e3@2 f3@2 d3 c3 d3@2 f3@2 f3@2 e3@3 ~@7'

// ---------------- THE PROPERS
// The introit, mode VII: "Populus Sion, ecce Dominus veniet ad salvandas
// gentes" (People of Sion, behold, the Lord shall come to save the
// nations). Eight bars.
const POPULUS = 'g3 c4 c4 d4 c4@2 c4@2 c4 d4 c4 b3 c4@2 ~@2 c4 d4 c4 d4 g3@2 g3 a3 b3 c4 c4 d4 c4@2 c4@2 c4 d4 d4 b3 d4 c4 c4@2 d4 c4 d4 b3 a3 g3 b3 c4 b3 a3 b3 g3 a3 g3 g3@3 ~@7'
// and its last phrase, "in laetitia cordis vestri" (in the joy of your
// heart). Four bars.
const HEART = 'g3@2 g3@2 g3 a3 c4 c4@2 c4 d4 e4 e4 d4 b3 c4 d4 e4 d4 c4 d4 c4 c4 a3 b3 c4 g3 a3 g3 g3@3'
// The gradual, mode V: "Ex Sion species decoris ejus" (out of Sion, the
// perfection of beauty). Its reciting note is c. Five bars.
const EX_SION = 'f3@2 a3 c4 c4 a3 c4 b3 g3 a3 c4 a3 a3 f3@2 ~ a3 f3 g3 a3 b3 c4 c4 d4 c4@2 c4 d4 e4 d4 c4 b3 c4 b3 a3@2 ~@4'
const RECITING = 'c4'
// The alleluia, mode I, with its jubilus. Five bars.
const ALLELUIA = 'd3 d3 c3 f3@2 g3 f3 bb3 a3@2 bb3 c4 bb3 a3 bb3 g3 f3 g3 a3 c4 a3 a3 g3 f3 a3 g3 e3 d3 e3 c3 e3 f3 g3 f3 d3 e3 f3 d3@2 ~'
// The offertory, mode III, its second half: "ostende nobis, Domine".
// Six bars.
const OFFERTORY = 'f3@2 e3 f3 g3 a3 g3 c4 c4 c4 c4 c4 b3 a3 c4 g3 g3 f3@2 ~@5 g3@2 g3 c4 c4 b3 c4 c4 c4 b3 a3 a3@2 a3 b3 a3 g3 a3 g3@2 ~@4'
// The communion, mode II: "Jerusalem surge, et sta in excelso: et vide
// jucunditatem, quae veniet tibi a Deo tuo" (Arise, O Jerusalem, and
// stand on high, and see the joy that comes to thee from thy God).
// Thirteen bars.
const SURGE = 'd3 e3 c3 d3 f3 f3 e3 f3 e3 f3 d3 f3 a3 g3@2 g3 g3 e3 f3 g3 g3 a3 g3@2 f3 g3 e3 d3@2 ~@3 f3@2 d3 c3 e3 c3 d3 e3 d3@2 d3@2 f3 d3 d3 c3 d3@2 f3 g3 f3 g3 f3 e3@2 ~@7 e3@2 g3 a3 g3 e3 f3 g3 e3 f3 d3 c3 e3 c3 d3 d3 c3 a2 c3@2 e3 g3 f3 f3 e3 g3 f3 e3 f3 d3 e3 d3 d3@3 ~@5'

// ---------------- HANDEL (Mutopia Project, CC BY 3.0; see THE SOURCES)
// "Comfort ye, comfort ye my people": the tenor's first four bars.
const COMFORT = 'b3@3 a3 ab3@4 ~@8 ~@8 e4@14 f#4 ab4 b3@4 a3@3 ab3 ab3 f#3 e3@2 ~@4 ~@8'
// "The voice of him that crieth in the wilderness: Prepare ye the way of
// the Lord, make straight in the desert a highway for our God." Eight bars.
const PREPARE = '~@4 ~@2 f#3@2 b3@4 ~@2 b3@2 eb4@4 ~@2 eb4@2 f#4@4 f#4@2 b3@2 e4@3 e4 e4@4 ~@4 ~@2 ab3@2 c4@4 c4@2 eb4@2 f#4@4 f#4@2 e4@2 c#4@8 ~@4 c#4@4 e4@4 e4@2 b3@2 c#4@2 c#4@2 ~@2 e4@2 f#4@4 d4@4 ~@4 d4@2 c#4@2 a3@4 ~@12'
// "Ev'ry valley, ev'ry valley shall be exalted, shall be exalted":
// bars 10-20 of the air. Eleven bars.
const VALLEY = 'e3@4 f#3@4 ab3@3 b3 b3@4 ~@16 ab3@4 a3@4 b3@3 e4 e4@6 eb4 c#4 b3@2 a3@2 ab3 f#3 e3@2 ~@4 ~@8 ~@2 b3@2 e4@6 eb4 c#4 b3@2 a3@2 ab3 f#3 e3@3 ab3 f#3 ab3 a3 ab3 f#3@3 a3 ab3 a3 b3 a3 ab3@3 b3 a3 b3 c#4 b3 a3@3 c#4 b3 c#4 eb4 c#4 b3@3 eb4 c#4 eb4 e4 eb4 c#4@3 e4 eb4 e4 f#4 e4 eb4 c#4 b3 f#4 e4 f#4 ab4 f#4 e4@2 ~@4 ~@2 e3@2 ab3@2 b3@2 e4@6 f#4 e4 eb4 c#4 b3@2 ~@4'
// "and ev'ry mountain and hill made low": bars 24-26. Three bars.
const LOW = '~@2 ~@2 ~@4 ~@2 f#3@2 b3@2 eb4@2 f#4@4 f#3@2 e4@2 eb4@2 e4 eb4 c#4@2 b3@2 f#3@8 ~@8'
// "the crooked straight, and the rough places plain": bars 27-33. Seven bars.
const STRAIGHT = '~@4 ~@2 b3@2 c#4@2 b3@2 c#4@2 b3@2 b3@8 ~@8 ~@4 b3@2 b3@2 b3@4 b3@2 b3@2 b3@8 e4@10 eb4@2 e4@2 eb4@2 e4@10 eb4@2 e4@2 eb4@2 e4@12 ~@2 ~@10'
// "But who may abide the day of his coming?" (the alto's first phrase,
// in three-eight). Two bars, sung at half speed.
const ABIDE = '~@4 a4@2 d4@3 e4 c#4@2 d4@4 a4@2 bb4@3 c5 bb4@2 a4@2 d4@2 ~@4'
// "For he is like a refiner's fire, for he is like a refiner's fire":
// the prestissimo. Ten bars.
const FIRE = 'f4@8 g4@6 g4@2 a4@2 bb4@2 c5@4 ~@4 bb4@2 a4@2 d5@2 c5@2 bb4@2 a4@2 g4@2 f4@2 e4@2 d4@2 e4@2 d4@2 c4@4 ~@8 g4@8 a4@6 a4@2 bb4@2 c5@2 d5@4 ~@4 c5@2 bb4@2 a4@2 g4@2 f#4@2 e4@2 d4@2 c4@2 bb3@2 a3@2 bb4@2 a4@2 g4@2 f4@2 eb4@2 d4@2 c4@2 bb3@2 c5@2 bb4@2 a4@2 g4@2 f#4@2 e4@2 d4@2 c4@2 bb3@2 a3@2 g3@4 ~@8'

// ---------------- THE HYMNS, in four parts, eight bars each
// STUTTGART: "Come, thou long-expected Jesus".
const STUTTGART = {
  S: 'd4@4 d4@4 g4@4 g4@4 a4@4 a4@4 b4@4 g4@4 d5@4 d5@4 e5@4 c5@4 a4@4 d5@4 b4@8 b4@4 b4@4 a4@4 b4@4 g4@4 a4@4 g4@4 f#4@4 g4@4 e4@4 d4@4 g4@4 g4@4 f#4@4 g4@8',
  A: 'd4@4 d4@4 b3@4 d4@4 e4@4 d4@4 d4@4 d4@4 f#4@4 g4@4 g4@4 g4@4 g4@4 f#4@4 g4@8 d4@4 g4@4 f#4@4 f#4@4 e4@4 e4@4 d4@4 d4@4 d4@4 c4@4 b3@4 b3@4 e4@4 d4@4 d4@8',
  T: 'b3@4 a3@4 g3@4 g3@4 g3@4 f#3@4 g3@4 b3@4 a3@4 d4@4 c4@4 e4@4 d4@4 d4@4 d4@8 g3@4 d4@4 d4@4 b3@4 b3@4 a3@4 a3@4 a3@4 g3@4 g3@4 g3@4 g3@4 a3@4 a3@4 b3@8',
  B: 'g3@4 f#3@4 e3@4 b2@4 c3@4 d3@4 g2@4 g3@4 d3@4 b2@4 c3@4 a2@4 d3@4 d3@4 g3@8 g2@4 b2@4 d3@4 eb3@4 e3@4 c#3@4 d3@4 d3@4 b2@4 c3@4 g2@4 e3@4 c3@4 d3@4 g2@8',
}
// WINCHESTER NEW: "On Jordan's bank the Baptist's cry". Its first note
// is an upbeat; here it is kept at the end of the eighth bar, so the
// hymn loops into itself.
const WINCHESTER = {
  S: 'c5@4 g4@4 a4@4 a4@4 g4@4 f4@4 e4@4 e4@4 f4@4 e4@4 d4@4 g4@4 g4@4 f#4@4 g4@4 g4@4 c5@4 d5@4 e5@4 c5@4 f5@4 e5@4 d5@4 e5@4 c5@4 a4@4 g4@4 c5@4 c5@4 b4@4 c5@4 g4@4',
  A: 'g4@4 e4@4 f4@4 f4@2 e4@2 d4@4 b3@4 c4@4 c4@4 c4@4 c4@4 b3@4 b3@4 e4@4 d4@2 c4@2 b3@4 d4@4 g4@4 f4@4 e4@4 g4@4 f4@4 g4@4 g4@4 g4@4 g4@4 f4@2 e4@2 d4@4 c4@4 d4@4 f4@4 e4@4 e4@4',
  T: 'c4@4 c4@4 c4@4 c4@4 g3@4 g3@4 g3@4 g3@4 f3@4 g3@4 g3@4 b3@4 a3@4 a3@4 g3@4 b3@4 c4@4 b3@4 c4@4 g3@4 a3@2 b3@2 c4@4 b3@4 c4@4 c4@4 c4@4 b3@4 a3@4 a3@4 g3@4 g3@4 c4@4',
  B: 'e3@4 c3@4 f3@4 a2@4 b2@4 g2@4 c3@4 c3@4 a2@4 c3@4 g2@4 e3@4 c3@4 d3@4 g2@4 g3@2 f3@2 e3@4 d3@4 c3@4 e3@4 d3@4 c3@4 g2@4 c3@4 e3@4 f3@4 g3@4 a3@4 f3@4 g3@4 c3@4 c3@4',
}
const hymn = (h, t, voice, speed = play) => stack(...['S', 'A', 'T', 'B'].map((v) => voice(speed(h[v], t))))

// ---------------- THE INSTRUMENTS
// parents: none
const herald = (p, g = .5) => p.s('gm_french_horn').attack(.03).release(.5).gain(g).room(.55).roomsize(5).orbit(3)
const trumpet = (p, g = .42) => p.s('gm_trumpet').attack(.01).release(.35).gain(g).room(.5).roomsize(5).orbit(3)
const flame = (p, g = .17) => p.s('sawtooth').lpf(2200).lpq(2).shape(.3).attack(.004).decay(.25).sustain(.45)
  .release(.08).gain(g).room(.35).orbit(3)
const choir = (p, g = .34) => p.s('gm_choir_aahs').attack(.05).release(.6).gain(g).room(.7).roomsize(6).orbit(4)
const reeds = (p, g = .14) => p.s('gm_church_organ').lpf(1300).attack(.05).release(.6).gain(g).room(.6).orbit(4)
const organ = (p, g = .1) => p.s('gm_church_organ').lpf(2600).attack(.04).release(.8).gain(g).room(.7).roomsize(7).orbit(5)
const strings = (p, g = .07) => p.s('gm_string_ensemble_1').attack(.4).release(1.2).gain(g).room(.6).orbit(5)
const celesta = (p, g = .28) => p.s('gm_celesta').gain(g).room(.7).delay(.2).delaytime(.375).delayfeedback(.25).orbit(6)
const bells = (p, g = .22) => p.s('gm_tubular_bells').gain(g).room(.8).roomsize(8).orbit(6)
const harp = (p, g = .14) => p.s('gm_orchestral_harp').gain(g).room(.6).orbit(6)
const low = (p, g = .3) => p.s('sawtooth').lpf(600).attack(.01).decay(.3).sustain(.6).release(.2).gain(g).orbit(2)

// ---------------- THE ROAD
// parents: none
const drums = (g = 1) => stack(
  s('bd ~ ~ ~ bd bd ~ ~').bank('RolandTR909').gain(.78 * g),
  s('~ ~ sd ~ ~ ~ sd ~').bank('RolandTR909').gain(.34 * g),
  s('hh*8').bank('RolandTR909').gain(.2 * g),
).orbit(1)
const hats = (g = 1) => s('hh*8').bank('RolandTR909').gain(.2 * g).orbit(1)
const bass = (g = 1) => note('g#1 g#1 g#2 g#1 d#2 g#1 g#2 d#2').s('sawtooth').lpf(380).lpq(3)
  .attack(.005).decay(.18).sustain(.35).release(.08).gain(.3 * g).orbit(2)
// the open fifth on the final, held
const drone = (g = 1) => note('[g#2,d#3,g#3]').s('gm_string_ensemble_1').attack(1.5).release(3).lpf(1800)
  .gain(.09 * g).room(.6).orbit(5)

// ---------------- THE HEARTS, from Vespers II
// The mother's: fifty to the minute; lub, and dub three tenths of a
// second after. The child's: three to each of hers.
// parents: Vespers II (a draft)
const MOTHER = 50 / 30 // beats to the bar
const hearts = (g = 1) => stack(
  s('bd').bank('RolandTR808').end(.3).lpf(140).gain(.6 * g).fast(MOTHER),
  s('bd').bank('RolandTR808').end(.25).speed(1.25).lpf(190).gain(.34 * g).fast(MOTHER).late(.15),
  s('bd').bank('RolandTR808').end(.1).speed(2.2).hpf(110).lpf(650).gain(.15 * g).fast(3 * MOTHER),
).orbit(7)

// ---------------- THE FORGE
// parents: none
// The anvil: two strokes to the bar, and each fold doubles them.
const anvil = (fold, g = 1) => stack(
  s('rim').bank('RolandTR909').speed(.7).gain(.5 * g),
  note('d#6').s('triangle').decay(.09).sustain(0).gain(.16 * g),
).struct('x x').ply(fold).orbit(6)
// the quench
const quench = s('white').struct('x').attack(.005).decay(1.9).sustain(0).hpf(500).lpf(5000).gain(.22).orbit(6)

// ============================================================
// THE SECTIONS
// ============================================================

// I. COMFORT YE (16 bars). The introit over the open fifth; then the
// tenor, at half speed, and under him the introit's last words, "in the
// joy of your heart", twice as slow: speak ye to the heart.
// parents: THE PROPERS, HANDEL
const secCOMFORT = stack(
  drone(),
  arrange([8, stack(choir(sing(POPULUS)), reeds(sing(POPULUS).transpose(-12), .08))], [8, silence]),
  arrange([8, silence], [8, herald(broad(COMFORT, HANDEL))]),
  arrange([8, silence], [8, reeds(sing(HEART).slow(2))]),
)

// II. ROAD-WORK (44 bars). The road starts. "Prepare ye the way", on
// the trumpet; then the gradual and Handel take turns, and the gradual
// is graded: whole, halfway, level.
// parents: THE GRADING, THE PROPERS, HANDEL, THE ROAD
const graded = (k) => stack(choir(sing(grade(EX_SION, k, RECITING))), reeds(sing(grade(EX_SION, k, RECITING)).transpose(-12), .1))
const secROAD = stack(
  arrange([2, stack(hats(), bass(.7))], [42, stack(drums(), bass())]),
  arrange(
    [8, trumpet(play(PREPARE, HANDEL))],
    [5, graded(1)],
    [11, herald(play(VALLEY, HANDEL))],
    [5, graded(.5)],
    [3, herald(play(LOW, HANDEL))],
    [5, graded(0)],
    [7, herald(play(STRAIGHT, HANDEL))],
  ),
)

// III. THE NURSERY (16 bars). The road stops. Two hearts; STUTTGART at
// half speed, the tune on the celesta and the other parts on strings.
// parents: THE HEARTS, THE HYMNS
const secNURSERY = stack(
  drone(.7),
  hearts(),
  celesta(broad(STUTTGART.S, STUTT + 12)),
  strings(stack(broad(STUTTGART.A, STUTT), broad(STUTTGART.T, STUTT), broad(STUTTGART.B, STUTT))),
)

// IV. WATER AND THE SPIRIT (16 bars). WINCHESTER NEW on the organ over
// running water, twice; the second time the choir takes the tune and
// the road comes back, the kick on one and three: "And there went out
// unto him all the land of Judaea, and they of Jerusalem" (Mark 1:5).
// parents: THE HYMNS, THE ROAD
const ripple = harp(note('g#3 d#4 g#4 d#5 g#5 d#5 g#4 d#4').fast(2))
const secWATER = stack(
  drone(.6),
  ripple,
  hymn(WINCHESTER, WINCH, (p) => organ(p)),
  arrange([8, silence], [8, stack(
    choir(play(WINCHESTER.S, WINCH)),
    hats(.8),
    s('bd ~ bd ~').bank('RolandTR909').gain(.5).orbit(1),
  )]),
)

// V. THE FORGE (16 bars). The refiner sits: "But who may abide", at half
// speed, over a low G sharp and an anvil at two strokes a bar. Then the
// fire, and the folds: four strokes, eight, sixteen. Then the quench.
// parents: HANDEL, THE FORGE
const secFORGE = stack(
  arrange([14, note('g#1').s('sine').attack(.5).release(2).gain(.22).orbit(2)], [2, silence]),
  arrange([4, herald(broad(ABIDE, MINOR), .45)], [10, flame(play(FIRE, MINOR))], [2, silence]),
  arrange([4, anvil(1)], [3, anvil(2)], [3, anvil(4)], [4, anvil(8)], [1, quench], [1, silence]),
  arrange([4, silence], [10, s('bd*4').bank('RolandTR909').gain(.5).orbit(1)], [2, silence]),
)

// VI. THE OFFERING (8 bars). The same prayer, three times at once: this
// Sunday's offertory in the choir; last Sunday's alleluia verse an
// octave down on the reeds (PARENTS); and from the third bar, last
// Sunday evening's responsory two octaves up on the celesta.
// parents: PARENTS, THE PROPERS
const secOFFERING = stack(
  drone(.8),
  arrange([6, choir(sing(OFFERTORY))], [2, silence]),
  reeds(sing(OSTENDE).transpose(-12), .12),
  arrange([2, silence], [6, celesta(sing(OSTENDE_1 + ' ' + OSTENDE_2).transpose(12), .2)]),
)

// VII. THE ROADS OF THE CITY (10 bars). The road at full; the alleluia
// high in the choir, then low, at the height of the smallest citizen,
// where it is the bass.
// parents: THE PROPERS, THE ROAD
const secCITY = stack(
  drums(),
  arrange([5, bass()], [5, silence]),
  arrange(
    [5, stack(choir(sing(ALLELUIA).transpose(12)), reeds(sing(ALLELUIA), .1))],
    [5, low(sing(ALLELUIA).transpose(-12))],
  ),
)

// VIII. MIGHTIER THAN I (25 bars). The hook, on the bells. The
// communion, growing, over "Comfort ye", going round and fading. Then
// STUTTGART in full. Then the road and the two hearts.
// parents: PARENTS, THE PROPERS, HANDEL, THE HYMNS, THE HEARTS, THE ROAD
const secMIGHTIER = stack(
  arrange([13, drums(.8)], [8, drums()], [4, hats(.7)]),
  arrange([13, bass(.8)], [12, silence]),
  arrange([2, bells(sing(VIRI).transpose(12))], [23, silence]),
  arrange([13, choir(sing(SURGE), saw.range(.1, .42).slow(13))], [12, silence]),
  arrange([12, herald(play(COMFORT, HANDEL), saw.range(.5, 0).slow(12))], [13, silence]),
  arrange([13, silence], [8, stack(
    hymn(STUTTGART, STUTT, (p) => organ(p, .11)),
    choir(play(STUTTGART.S, STUTT), .38),
  )], [4, silence]),
  arrange([21, silence], [4, stack(hearts(), drone(.8))]),
)

// ============================================================
// THE ARRANGEMENT: the player's
// ============================================================
arrange(
  [16, secCOMFORT],
  [44, secROAD],
  [16, secNURSERY],
  [16, secWATER],
  [16, secFORGE],
  [8,  secOFFERING],
  [10, secCITY],
  [25, secMIGHTIER],
)
