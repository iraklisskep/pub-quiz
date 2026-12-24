// Edit this file to change the quiz. Each question has:
//   q: the question, a: the answer, note: optional extra line shown with the answer.
//   clip: optional audio file (the first 10 seconds are played), link: where to hear the full song.
const ROUNDS = [
  {
    questions: [
      { q: "Which is the top destination of 2026?", a: "France", note: "Based on forecasts: official 2026 totals aren't out yet. It had 102 million visitors in 2025." },
      { q: "Who topped Forbes' 2026 list of the world's highest-paid athletes?", a: "Cristiano Ronaldo", note: "About $300 million in twelve months." },
      { q: "What is the biggest box office hit of 2026 worldwide (so far)?", a: "Spider-Man: Brand New Day", note: "About $2.54 billion." },
      { q: "All year round, which cocktail do the Dutch search for online the most?", a: "Pornstar Martini", note: "About 43,000 searches a month (2025 figures). Aperol Spritz came second with 36,000." },
      { q: "Which country adopted the euro in 2026 and won Eurovision for the first time?", a: "Bulgaria", note: "DARA won with \u201cBangaranga\u201d." },
      { q: "What was Oxford's Word of the Year 2026?", a: "Slopaganda", note: "Low-quality propaganda made with AI." },
      { q: "In November 2026, which spacecraft became the first to get a full light-day away from Earth?", a: "Voyager 1", note: "It launched in 1977. If you say hello to it now, you wait two days for a reply." },
      { q: "Which sport made its Winter Olympics debut at Milano Cortina 2026?", a: "Ski mountaineering" },
      { q: "Which song was Spotify's most-streamed of 2026 worldwide?", a: "\u201cEnd of Beginning\u201d by Djo", note: "Djo is Joe Keery, who plays Steve in Stranger Things." },
      { q: "Which famous building finally reached its full height in February 2026, after more than a century of construction?", a: "The Sagrada Fam\u00edlia", note: "Work began in 1882. At 172.5 metres, it is the tallest church in the world." }
    ]
  },
  {
    questions: [
      { q: "Before it became a toy, what was Play-Doh sold as?", a: "Wallpaper cleaner", note: "It was made to lift coal soot off walls. It became a toy in the 1950s." },
      { q: "Which country has the most islands in the world?", a: "Sweden", note: "About 267,570, and most of them are uninhabited." },
      { q: "Who is the only person to become US president without ever being elected president or vice president?", a: "Gerald Ford", note: "Appointed vice president in 1973, then took over when Nixon resigned in 1974." },
      { q: "Which fish is an ingredient in traditional Worcestershire sauce?", a: "Anchovies" },
      { q: "In which country is it illegal to keep just one guinea pig, because it would get lonely?", a: "Switzerland", note: "There is even a service that rents out companion guinea pigs." },
      { q: "Which country has the most pyramids?", a: "Sudan", note: "At least 230, against 120 to 140 in Egypt." },
      { q: "Which country has played in the most men's World Cup finals without ever winning one?", a: "The Netherlands", note: "Beaten in 1974, 1978 and 2010." },
      { q: "Which animal, not a monkey or ape, has fingerprints almost identical to a human's?", a: "The koala", note: "They are hard to tell apart even under a microscope." },
      { q: "Which gas is used in cans of whipped cream?", a: "Laughing gas", note: "Nitrous oxide, the same gas dentists use to relax you." },
      { q: "What was used as fake movie snow back in the 1940s? Bonus points if you can name two or three!", a: "Cornflakes, asbestos, foam", note: "White-painted cornflakes and fire-extinguisher foam! 1 point each, up to 3. Also accept soap flakes and gypsum." }
    ]
  },
  {
    questions: [
      { q: "In which country was Hawaiian pizza invented?", a: "Canada", note: "Fun fact: the inventor was Greek! Sam Panopoulos moved to Canada and created it in 1962." },
      { q: "Which famous painter was questioned over the theft of the Mona Lisa in 1911?", a: "Pablo Picasso", note: "He was innocent, of that theft at least." },
      { q: "The Statue of Liberty wasn't always green. What colour was it originally?", a: "Copper brown", note: "Its copper skin turned green as it weathered. Accept brown or copper." },
      { q: "On which planet does one full rotation take longer than a year?", a: "Venus", note: "243 Earth days to rotate, about 225 to orbit the Sun." },
      { q: "Saffron comes from which flower?", a: "The crocus" },
      { q: "On which island do France and the Kingdom of the Netherlands share a land border?", a: "Saint Martin", note: "Sint Maarten to the Dutch. Divided since 1648." },
      { q: "What did Nintendo make when it was founded in 1889?", a: "Playing cards" },
      { q: "Which animal produces cube-shaped poo?", a: "The wombat" },
      { q: "Three films share the record of 11 Oscars. Name one, and get a bonus point for each extra one!", a: "Ben-Hur, Titanic, The Return of the King", note: "1 point for the first, plus 1 for each extra. Up to 3 points." },
      { q: "What is Scotland's national animal?", a: "The unicorn" }
    ]
  },
  {
    intro: "5 Christmas pop songs, 10 seconds each. 1 point for the title and 1 for the artist.",
    questions: [
      { q: "Name the song and the artist.", a: "Underneath the Tree \u2013 Kelly Clarkson",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/22/f2/db22f256-aa1b-9d19-dbb5-f1f0d77fe0a0/mzaf_2336585480409775230.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/underneath-the-tree/720861443?i=720861445" },
      { q: "Name the song and the artist.", a: "Santa Tell Me \u2013 Ariana Grande",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6b/d2/1d/6bd21d64-998e-592a-2b7e-f1a42674ce80/mzaf_1649361025127586646.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/santa-tell-me/1444319981?i=1444319982" },
      { q: "Name the song and the artist.", a: "Snowman \u2013 Sia",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2e/4c/43/2e4c43fb-efc6-4ea4-ffd2-141511e9a69e/mzaf_11409859438872626218.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/snowman/1440098012?i=1440098017" },
      { q: "Name the song and the artist.", a: "Step Into Christmas \u2013 Elton John",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2c/66/70/2c66703f-fd19-7759-29f2-8be3cdb1f6ac/mzaf_12191555021627897085.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/step-into-christmas/1440912739?i=1440912990" },
      { q: "Name the song and the artist.", a: "Christmas Lights \u2013 Coldplay",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f9/b0/e0/f9b0e068-29c8-ef10-7e57-6c2a9656f33d/mzaf_11668376369653060732.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/christmas-lights/693525980?i=693526009" }
    ]
  }
];

// The very last question, after round 4.
const BONUS = { q: "How many tokens did I consume to make this quiz with Claude?", a: "About 19 million", note: "Counted when this version went live on GitHub. The closest guess gets the 2 points." };

// Background music: instrumental recordings, played quietly in a loop.
// By Kevin MacLeod (incompetech.com), licensed under CC BY 3.0, via Wikimedia Commons.
const MUSIC = [
  "https://upload.wikimedia.org/wikipedia/commons/8/8a/Jingle_Bells_%28Calm%29_%28ISRC_USUAN1100188%29.mp3",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Angels_We_Have_Heard_on_High_%28ISRC_USUAN1100329%29.mp3",
  "https://upload.wikimedia.org/wikipedia/commons/a/a6/Deck_the_Halls_A_%28ISRC_USUAN1100263%29.mp3",
  "https://upload.wikimedia.org/wikipedia/commons/f/f6/Oh_Holy_Night_%28ISRC_USUAN1100127%29.mp3"
];
