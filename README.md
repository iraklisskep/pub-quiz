# Christmas Pub Quiz

A big-screen pub quiz: 35 questions in 4 rounds plus a bonus question, run by a quizmaster while teams write answers on paper.
All of a round's questions are shown first, then its answers one by one.

- **Right / left arrow** (or a presentation clicker): next / back. On an answer slide, the first press reveals the answer.
- **Space**: play the song clip on a song question; otherwise the same as the right arrow
- **P**: play the song clip again
- **T**: stop or restart the timer. It starts by itself on every question; choose the time on the start screen (60 seconds by default).
- **M**: Christmas music on or off
- **F**: full screen

The music and song clips are streamed, so the quiz needs an internet connection.
To change the questions, edit `questions.js`. Also raise the number in `questions.js?v=` in `index.html`,
so browsers do not keep showing the old questions.

## Credits

Background music by Kevin MacLeod (incompetech.com), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/):
"Jingle Bells (Calm)", "Angels We Have Heard on High", "Deck the Halls A" and "Oh Holy Night", via Wikimedia Commons.
Song previews are streamed from Apple Music.
