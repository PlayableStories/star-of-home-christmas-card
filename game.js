/*
  YOUR GAME GOES HERE
  ===================
  This is a blank placeholder. Replace it with your own game.

  The envelope (index.html + shell.js) calls startGame(stage, cardComplete) when the
  player taps "Play your card".

    stage         — an empty box on the page. Put your whole game inside it.
                    Use stage.clientWidth / stage.clientHeight for its size.
    cardComplete  — call this ONCE when the player reaches the end of your game.
                    The envelope then shows your charity and the donate button.

  Optionally return a function that stops your game (timers, animation loops, sounds).
  The envelope calls it when the game ends or restarts.

  Keep it: phone-friendly (tap, no keyboard), playable in about 1–2 minutes.

  A prompt you can give your AI:
    "Replace the game in game.js with [my game idea]. Keep the function
     startGame(stage, cardComplete). Draw everything inside stage, make it work
     with taps on a phone, and call cardComplete() when the game ends.
     Don't change any other file."
*/

function startGame(stage, cardComplete) {
  // Your game brings its own styles, so nothing leaks into the envelope.
  const style = document.createElement("style");
  style.textContent = `
    .ph { position:absolute; inset:16px; display:grid; place-content:center; gap:14px;
          text-align:center; padding:24px; border:2px dashed #c9c4b8; border-radius:12px;
          color:#4a4a4a; font:16px/1.5 Nunito, system-ui, sans-serif; }
    .ph h2 { margin:0; font:600 clamp(26px,6vw,34px)/1.1 Fraunces, Georgia, serif; color:#1f1f1f; }
    .ph p { margin:0; max-width:32ch; justify-self:center; }
    .ph small { color:#7a7568; font-size:13px; }
    .ph code { background:#f1eee6; padding:1px 6px; border-radius:4px; }
  `;

  const box = document.createElement("div");
  box.className = "ph";
  box.innerHTML = `
    <small>Placeholder game</small>
    <h2>Your game goes here</h2>
    <p>Replace <code>game.js</code> with your own game. When the player reaches the end, call <code>cardComplete()</code>.</p>
    <button type="button" class="btn">Finish the game</button>
  `;
  box.querySelector("button").addEventListener("click", cardComplete);

  stage.append(style, box);

  return function stopGame() {
    // Stop timers, animation loops and sounds here.
  };
}
