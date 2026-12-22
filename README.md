# Star of Home

**A Christmas card you can play, from [Into Storymode](https://intostorymode.com).**

[![A night sky over quiet hills, with a bicycle drawn in stars](assets/preview.jpg)](https://playablestories.github.io/star-of-home-christmas-card/)

[**Play the card**](https://playablestories.github.io/star-of-home-christmas-card/) · [Make a personal link](https://playablestories.github.io/star-of-home-christmas-card/make-link.html)

Open the envelope and follow the stars. Each star you tap plays the next bar of *Silent Night*, and every four become something that means home. It takes about a minute, works on a phone, and is best with the sound on.

## The idea

In the Christmas story, a star leads to a newborn baby. Here it leads home. Not one particular house, but *a* home, which can be found wherever you are.

So the game has no wrong stars. Whichever ones you follow, the song comes out right and you arrive somewhere warm.

- **You play the song.** It moves when you do, and waits when you stop.
- **No instructions.** One star glows and hums, and that's enough to begin.
- **Different every time.** There are 12 things to find, four in each play. New ones come first, so three plays show them all.

## Send it to someone

1. Open the [link maker](https://playablestories.github.io/star-of-home-christmas-card/make-link.html).
2. Type who it's to, who it's from and a message.
3. Copy the link and send it. Their name appears on the envelope.

## Change it

There's nothing to install or build. It's plain HTML, CSS and JavaScript, with the pictures drawn in SVG and the music made in the browser.

| To change | Look in |
|---|---|
| The letter, colours, invitation and button | `card.config.js` |
| The speed of the song and the animations | `TUNING` in `game.js` |
| The notes | `SONG` in `game.js` |
| The things the stars become | `OBJECTS` in `game.js` |
| The thank-you screen's layout and the link preview text | `index.html` |
| The link preview picture | `assets/preview.jpg` |

To try it on your computer, run this in the project folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/?to=Sam&from=Ali

[BRIEF.md](BRIEF.md) has the full design and how it changed through playtesting. [TECHNICAL.md](TECHNICAL.md) covers testing, hosting and link previews. If you're using an AI helper, it should read [AGENTS.md](AGENTS.md) first.

## Make your own

This card is built on [PlayableWishes](https://github.com/PlayableStories/PlayableWishes), a free template for making a Christmas card that's a little game. You don't need any coding experience: its README takes you through it step by step.

## Credits

- Designed by William Wong, Into Storymode, and built with Claude.
- Music: *Silent Night* by Franz Xaver Gruber, 1818 (public domain).

Do you have a story you'd like people to play, not just read? [Come and say hello](https://intostorymode.com/keep-in-touch/).
