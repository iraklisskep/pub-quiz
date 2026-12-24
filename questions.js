// Edit this file to change the quiz. Each question has:
//   q: the question, a: the answer, note: optional extra line shown with the answer.
//   clip: optional audio file (the first 10 seconds are played), link: where to hear the full song.
const ROUNDS = [
  {
    name: "The Year 2026",
    questions: [
      { q: "Which country is expected to be the most visited in the world in 2026?", a: "France", note: "It had 102 million visitors in 2025. Spain is close behind, with 90 million by the end of October 2026." },
      { q: "Who topped Forbes' 2026 list of the world's highest-paid athletes?", a: "Cristiano Ronaldo", note: "About $300 million in twelve months." },
      { q: "What is the biggest box office hit of 2026 worldwide (so far)?", a: "Spider-Man: Brand New Day", note: "About $2.54 billion." },
      { q: "Which cocktail did the Dutch google most in the summer of 2026?", a: "Aperol Spritz", note: "Top of the NL Cocktailmonitor in June, July and August." },
      { q: "Which country adopted the euro in 2026 and won Eurovision for the first time?", a: "Bulgaria", note: "DARA won with \u201cBangaranga\u201d." },
      { q: "What was Oxford's Word of the Year 2026?", a: "Slopaganda", note: "Low-quality propaganda made with AI." },
      { q: "In 2026, Artemis II took humans farther from Earth than ever before. Which mission held the old record?", a: "Apollo 13", note: "It had stood since 1970." },
      { q: "Which sport made its Winter Olympics debut at Milano Cortina 2026?", a: "Ski mountaineering" },
      { q: "Which song was Spotify's most-streamed of 2026 worldwide?", a: "\u201cEnd of Beginning\u201d by Djo", note: "Djo is Joe Keery, who plays Steve in Stranger Things." },
      { q: "Which famous building finally reached its full height in February 2026, after more than a century of construction?", a: "The Sagrada Fam\u00edlia", note: "Work began in 1882. At 172.5 metres, it is the tallest church in the world." }
    ]
  },
  {
    name: "Mixed Bag",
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
      { q: "Before the 1946 classic It's a Wonderful Life, what was used as fake movie snow?", a: "Cornflakes painted white", note: "They crunched so loudly that actors had to re-record their lines. Also accept cotton or asbestos (yes, really)." }
    ]
  },
  {
    name: "Mixed Bag: The Sequel",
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
    name: "Name That Tune",
    intro: "5 songs, 10 seconds each. 1 point for the title and 1 for the artist. Hint: none of these titles is ever sung in the song.",
    questions: [
      { q: "Name the song and the artist.", a: "Bohemian Rhapsody \u2013 Queen", note: "",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4b/83/09/4b8309c3-e3b2-10bd-ea80-ec017d832503/mzaf_9752264660400108875.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/bohemian-rhapsody/6781024026?i=6781024437" },
      { q: "Name the song and the artist.", a: "Smells Like Teen Spirit \u2013 Nirvana", note: "",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/65/49/4e/65494e02-b6d3-26d8-6b0c-9bd98dcf4d5d/mzaf_7665413316386155700.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/smells-like-teen-spirit/1440783617?i=1440783625" },
      { q: "Name the song and the artist.", a: "Viva la Vida \u2013 Coldplay", note: "",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/30/8e/a3308eed-d8b7-e0b3-f09d-5e1b0f4d660a/mzaf_8517946447501075134.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/viva-la-vida/1122773394?i=1122773680" },
      { q: "Name the song and the artist.", a: "Song 2 \u2013 Blur", note: "",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b3/db/3d/b3db3dd7-65ba-8a26-63fb-86dbfd87303e/mzaf_3062922712097077162.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/song-2/867694889?i=867694916" },
      { q: "Name the song and the artist.", a: "Baba O'Riley \u2013 The Who", note: "Often mistaken for \u201cTeenage Wasteland\u201d.",
        clip: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/35/1d/4a351dda-bd63-b7be-bcfd-b5a63b033e05/mzaf_9841159092656846881.plus.aac.p.m4a",
        link: "https://music.apple.com/us/album/baba-oriley/1440850317?i=1440850320" }
    ]
  }
];

// Background music: instrumental recordings, played quietly in a loop.
// By Kevin MacLeod (incompetech.com), licensed under CC BY 3.0, via Wikimedia Commons.
const MUSIC = [
  "https://upload.wikimedia.org/wikipedia/commons/8/8a/Jingle_Bells_%28Calm%29_%28ISRC_USUAN1100188%29.mp3",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Angels_We_Have_Heard_on_High_%28ISRC_USUAN1100329%29.mp3",
  "https://upload.wikimedia.org/wikipedia/commons/a/a6/Deck_the_Halls_A_%28ISRC_USUAN1100263%29.mp3",
  "https://upload.wikimedia.org/wikipedia/commons/f/f6/Oh_Holy_Night_%28ISRC_USUAN1100127%29.mp3"
];
