# Build brief: Into Storymode Christmas card

A Christmas card that is a small browser game. You follow stars, and each one plays the next phrase of *Silent Night*. The stars gather into things that mean home, and then into a door, where someone holds out a hand.

**Feeling:** *However far you are, you can always find a home.*

**Target:** ready to send by 24 December 2026. Build Phase 1 only, then stop so William can play it on a phone.

> **Changed after the first playtest (22 December). Where this differs from the text below, this wins.**
>
> - The music never waits for the pictures. Constellations form in an arc across the top, left to right, with 1 and 4 a little lower, while the player keeps picking stars below.
> - One star plays one bar, about two seconds, so there are 22 stars and then the hand. The player can tap up to two bars ahead.
> - The number of constellations isn't fixed by design. Every four stars make one, which gives four in this song. All 12 objects are in.
> - Each play finds one thing for each place in the room: floor (bicycle, dog, cat), left shelf (teapot, flower, clock), right shelf (book, people holding hands, quill), top shelf (candle, bird, leaf). Unseen things come first, so three plays show all 12. The shape of the stars decides between the unseen ones.
> - The ox was replaced by a bicycle.
> - The last screen invites people to share a story, with a button to the Into Storymode keep-in-touch page. The closing message appears only in the game.
> - The last six stars build the door as the song ends: four corners, the handle, and a star hung on it.

---

## 1. Setup

- Create a new public repo from the `PlayableStories/PlayableWishes` template. Name: `star-of-home-christmas-card`.
- Follow the repo's `AGENTS.md`: no build step, plain JavaScript in a classic script, phone first, and the `startGame(stage, cardComplete)` contract.
- Put the game in `game.js` and the settings in `card.config.js`. No libraries needed: use inline SVG and Web Audio.
- Two small edits to `index.html` are approved: the link-preview tags, and one line on the last screen (section 8).

## 2. Principles

1. **There are no wrong stars.** Any star the player picks leads somewhere. No fail state, score, timer or hint text.
2. **No words during play.** The only words in the game itself are the final message. The envelope, letter and last screen keep theirs.
3. **The player's taps play the song.** If they stop, the music waits.
4. **Home is offered, not won.** The door opens by itself. The player chooses to take the hand.
5. **We see through the player's eyes.** There is no player character.

## 3. The game, moment by moment

| Part | Player does | What happens |
|---|---|---|
| Sky | Looks | Dark night, many stars. One pulses softly and hums. |
| Group 1: Company | Taps 4 stars | Song line 1. The stars become the **ox**. |
| Group 2: Warmth | Taps 4 stars | Song line 2. The stars become the **teapot**. |
| Group 3: Time | Taps 4 stars | Song line 3. The stars become the **book**. |
| Group 4: Door | Taps 4 stars | Song line 4, without its last note. The stars become a **door**, which swings open. |
| The hand | Taps the hand | The last note plays. |
| Message | Reads | The final line appears, then the card's last screen. |

Expect 75 to 90 seconds in total. The music alone is about 45 to 50 seconds.

### Picking stars

- Show about 14 tappable stars at a time, spread across the stage, plus faint background stars that can't be tapped.
- Tap targets are at least 44 px and never overlap.
- On tap, the star brightens at once and its phrase plays. A thin thread of light joins it to the previous star in the group.
- After the first tap, a faint thread reaches from the chosen star towards two or three nearby stars. This suggests what to do, but every other star still works.
- If a phrase is still playing, light the tapped star immediately and queue its phrase. Queue one phrase at most; ignore further taps until there is room.
- After about 6 seconds with no tap, pulse one star again.

### Stars becoming an object

1. After the fourth star, the four stars drift into the object's four anchor points (about 1.2 s, eased). Match stars to anchors by the shortest total distance, so they don't cross over each other.
2. Fine lines draw the rest of the object between and around them (about 1 s).
3. The object makes one small gesture (section 5).
4. It shrinks and settles near the top of the sky, still faintly lit. New stars fade in for the next group.

Steps 1 to 3 may overlap the end of the musical phrase. Don't take more than about 3.5 s between the end of a line and the next tap being possible.

### The door and the hand

- The last four stars become the corners of a door. Its outline draws, warm light shows around the edges, and it swings open without a tap.
- **Inside:** warm light, and the three objects the player found, now drawn in solid warm shapes instead of star lines.
- **The silhouette:** stands a little to one side, so there is clearly room to come in. Soft rounded edges, leaning slightly forward, palm facing up. No visible face, age or gender.
- It must not look threatening. Keep the light behind it bright and warm, keep it smaller than the doorway, and never let it move suddenly towards the player.
- The hand glows and pulses exactly like the first star. The song is left hanging, so the tap finishes it.
- The hand's tap target should be generous: at least 88 px.
- On tap, play the final note and chord, let the light widen to fill the stage, then fade in the message:

> However far you are, you can always find a home.

- Hold the message for at least 5 seconds, then let a tap continue. Continue automatically after about 10 seconds. **Only then call `cardComplete()`**, because the shell stops the game and changes screen almost immediately.

## 4. Music

*Silent Night* by Franz Xaver Gruber, in C major and 3/4. The tune is in the public domain. Write it as note data and synthesise it with Web Audio. Don't use a recording or someone else's MIDI file.

Durations are in quarter-note beats. Start at 92 bpm and keep the tempo in one constant.

| Star | Notes | Chord |
|---|---|---|
| 1.1 | G4 1.5, A4 0.5, G4 1, E4 3 | C |
| 1.2 | G4 1.5, A4 0.5, G4 1, E4 3 | C |
| 1.3 | D5 2, D5 1, B4 3 | G |
| 1.4 | C5 2, C5 1, G4 3 | C |
| 2.1 | A4 2, A4 1 | F |
| 2.2 | C5 1.5, B4 0.5, A4 1 | F |
| 2.3 | G4 1.5, A4 0.5, G4 1 | C |
| 2.4 | E4 3 | C |
| 3.1 to 3.4 | Same as 2.1 to 2.4 | F, F, C, C |
| 4.1 | D5 2, D5 1, F5 1.5, D5 0.5, B4 1 | G7 |
| 4.2 | C5 3, E5 3 | C |
| 4.3 | C5 1, G4 1, E4 1 | C |
| 4.4 | G4 1.5, F4 0.5, D4 1 | G7, left ringing quietly |
| Hand | C4 6 | C |

**Sound**

- A soft music-box or celesta tone: sine plus a quiet octave and a gentle decay, with a little echo.
- Build the harmony gradually. Line 1 is melody only. Line 2 adds a quiet bass note. Lines 3 and 4 add soft chords. The hand's chord is the fullest and warmest.
- Create or resume the `AudioContext` inside `startGame`, which runs from the "Play your card" tap. Call `resume()` again on each tap in case the phone has suspended it.
- Schedule notes with the audio clock, not `setTimeout`.
- Provide a small mute icon. The game must still make sense in silence, since a phone may be muted.

## 5. Objects

All 12 objects are below. **Phase 1 needs only the ox, teapot and book.**

| Group | Object | Shape | Feature that must read clearly | Gesture |
|---|---|---|---|---|
| Company | **Ox** | Wide | Curved horns, heavy shoulders | Lowers its head and breathes out |
| | Dog | Tall | Sitting, ears up | Tail wags |
| | Cat | Compact | Curled up, two ears | Curls in tighter |
| | Bird | Spread | Open wings | Lands and folds its wings |
| Warmth | **Teapot** | Compact | Spout and handle | Steam rises |
| | Candle | Tall | Flame | Catches light |
| | People | Wide | Arms around each other | Lean in |
| | Flower | Spread | Open petals | Opens |
| Time | **Book** | Wide | Open, two pages | A page turns |
| | Quill | Tall | Feather and nib | Writes one stroke |
| | Clock | Compact | Round face, two hands | A hand moves |
| | Leaf | Spread | Central vein | Drifts down |

- Define each object as data: `id`, `group`, `shape`, four `anchors`, SVG `lines`, a solid `warm` version for the room, and a `gesture`. Adding an object must not mean changing the game logic.
- Draw original artwork. Aim for the simplest line that can be recognised without a caption.
- The ox is a deliberate choice: it stands for a way of living alongside animals and land. Don't swap it for a reindeer or make it a joke.

## 6. Look

- **Sky:** deep blue-black at the top, slightly lighter towards the horizon, with a low, plain line of hills.
- **Stars and lines:** pale, slightly warm white. Fine lines with rounded ends.
- **Warm colour:** save amber for the door. It should be the first strong warmth in the game.
- Avoid snowflakes, Santa hats, tinsel and red-and-green.
- Movement is slow and eased, with nothing bouncing.

## 7. Technical requirements

- Works from 320 px wide. Lay out from `stage.clientWidth` and `clientHeight`, and handle resizing without losing progress.
- Use pointer events. Make stars and the hand focusable buttons with simple labels such as "Star" and "Take the hand", so the game also works by keyboard and screen reader. Announce each object and the final message through a polite live region.
- **Reduced motion:** the template switches off all CSS animation and transitions. In that mode, use short JavaScript opacity fades or direct changes. Never wait for `animationend` or `transitionend` to move the game on.
- Return a cleanup function that stops animation frames, timers, listeners and sound, and closes the `AudioContext`.
- "Play again" must start cleanly.
- Prefix all class names, for example `hs-`.

## 8. Card settings

Set in `card.config.js`:

- `charity.name`: "Into Storymode"
- `charity.url`: `https://www.intostorymode.com`
- `charity.why`: "However far you are, you can always find a home." This means people who press "Skip to the end" still see it.
- `charity.button`: "Visit Into Storymode"
- `charity.note`: "Opens the Into Storymode website."
- `defaults.to`: "friend"
- `defaults.from`: "William"
- `defaults.message`: "Merry Christmas! I made you a little game instead of a card.\nTap a star, and see where it leads." *(placeholder, William to confirm)*
- `colours`: `ground` in the sky's deep blue, `accent` in the door's amber. Check that white button text stays readable on it; darken the amber if not.
- `credit.text`: "" (it would repeat the button)

In `index.html`:

- On the last screen, replace "made this card for [charity]" with "[from] made this card for you."
- Update the link-preview title, description and address. Suggested title: "A Christmas card from Into Storymode". Suggested description: "A little game instead of a card. Follow the stars." Don't show the open door in the preview image.

## 9. Phases

**Phase 1: one complete play (build this now)**

Ox, teapot, book, door, hand and message, always in that order. Simple SVG art is fine, but the ox, the silhouette and the timing need care.

Then stop and give William a link to test.

**Phase 2: all 12 objects (only after Phase 1 is approved)**

- Add the other nine objects.
- Each play draws one object from each group: Company, then Warmth, then Time.
- The shape of the four chosen stars picks which object appears. Use their bounding box: clearly wide, clearly tall, small (compact) or large (spread). Keep the thresholds in one place.
- If the matching object has already been seen, choose an unseen one from the same group. Four plays then reveal all 12. After that, go by shape alone.
- Remember seen objects in `localStorage`, wrapped in `try/catch`. The game must work without it.
- Objects found earlier stay faintly in the background sky.

**Not in scope:** words for each object, saving or sharing a player's home, showing other people's homes, a player character, a language switch.

## 10. Done when

- [ ] The full path works on a real phone: envelope, letter, game, message, last screen, play again.
- [ ] It can be finished by tapping any stars, in any order, quickly or slowly.
- [ ] *Silent Night* is recognisable, and stopping between stars doesn't break it.
- [ ] The last note is clearly missing until the hand is tapped.
- [ ] It works with sound off, with reduced motion on, and by keyboard.
- [ ] Skipping mid-game leaves no sound playing.
- [ ] There are no console errors.

## 11. Playtest questions for William

Ask three people, without explaining anything first:

1. What were the three things you found?
2. Did it feel like you were playing the song?
3. How did you feel when the door opened? Listen for "welcome". If anyone says "creepy", fix the silhouette before anything else.
