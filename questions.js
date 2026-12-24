// Edit this file to change the quiz. Each question has:
//   q: the question, a: the answer, note: optional extra line shown with the answer.
const ROUNDS = [
  {
    name: "The Year 2026",
    questions: [
      { q: "Which country welcomed the most international visitors in 2025, the latest full year on record?", a: "France", note: "102 million visitors, ahead of Spain on 96.8 million." },
      { q: "Who topped Forbes' 2026 list of the world's highest-paid athletes?", a: "Cristiano Ronaldo", note: "About $300 million in twelve months." },
      { q: "What was the biggest box office hit of 2026 worldwide?", a: "Spider-Man: Brand New Day", note: "About $2.54 billion." },
      { q: "Which cocktail did the Dutch google most in the summer of 2026?", a: "Aperol Spritz", note: "Top of the NL Cocktailmonitor in June, July and August." },
      { q: "Who scored the only goal of the 2026 men's World Cup final?", a: "Ferran Torres", note: "Spain 1-0 Argentina, in the 106th minute." },
      { q: "Which country adopted the euro in 2026 and won Eurovision for the first time?", a: "Bulgaria", note: "DARA won with \u201cBangaranga\u201d." },
      { q: "Which word for low-quality AI-generated propaganda was Oxford's Word of the Year 2026?", a: "Slopaganda" },
      { q: "In 2026, Artemis II took humans farther from Earth than ever before. Which mission held the old record?", a: "Apollo 13", note: "It had stood since 1970." },
      { q: "Who became the first Italian Formula 1 world champion since 1953?", a: "Kimi Antonelli", note: "Driving for Mercedes." },
      { q: "Which sport made its Winter Olympics debut at Milano Cortina 2026?", a: "Ski mountaineering" },
      { q: "Spotify's most-streamed song of 2026 was \u201cEnd of Beginning\u201d by Djo. Which Stranger Things actor is Djo?", a: "Joe Keery", note: "He plays Steve Harrington." },
      { q: "Which Oscar category was awarded for the very first time in 2026?", a: "Best Casting" }
    ]
  },
  {
    name: "Around the World",
    questions: [
      { q: "Which country has the most pyramids?", a: "Sudan", note: "At least 230, against 120 to 140 in Egypt." },
      { q: "On which island do France and the Kingdom of the Netherlands share a land border?", a: "Saint Martin", note: "Sint Maarten to the Dutch. Divided since 1648." },
      { q: "Only two countries are surrounded entirely by landlocked countries. Name either one.", a: "Liechtenstein or Uzbekistan" },
      { q: "Which sea has no coastline?", a: "The Sargasso Sea", note: "It is bounded by four Atlantic currents." }
    ]
  },
  {
    name: "Science & Nature",
    questions: [
      { q: "On which planet does one full rotation take longer than a year?", a: "Venus", note: "243 Earth days to rotate, about 225 to orbit the Sun." },
      { q: "Which animal produces cube-shaped poo?", a: "The wombat" },
      { q: "Two letters of the alphabet appear in no chemical element's symbol. Name either one.", a: "J or Q" }
    ]
  },
  {
    name: "History & Culture",
    questions: [
      { q: "What is Scotland's national animal?", a: "The unicorn" },
      { q: "In 1896, Britain won the shortest war in history. Who was it fighting?", a: "Zanzibar", note: "It lasted between 38 and 45 minutes." },
      { q: "In 1667 the English kept New Netherland, including Manhattan. Which South American colony did the Dutch keep?", a: "Suriname", note: "Settled by the Treaty of Breda." },
      { q: "Which famous painter was questioned over the theft of the Mona Lisa in 1911?", a: "Pablo Picasso", note: "He was innocent, of that theft at least." },
      { q: "What did Nintendo make when it was founded in 1889?", a: "Playing cards" }
    ]
  },
  {
    name: "Food & Drink",
    questions: [
      { q: "Which fish is an ingredient in traditional Worcestershire sauce?", a: "Anchovies" },
      { q: "Saffron comes from which flower?", a: "The crocus" },
      { q: "Which cocktail's name means \u201cstrained pineapple\u201d?", a: "Pi\u00f1a Colada" }
    ]
  },
  {
    name: "Film, Music & Sport",
    questions: [
      { q: "Three films share the record of 11 Oscars. Name one of them.", a: "Ben-Hur, Titanic or The Return of the King" },
      { q: "Which British band was originally called On a Friday?", a: "Radiohead", note: "Named after their rehearsal day." },
      { q: "Which country has played in the most men's World Cup finals without ever winning one?", a: "The Netherlands", note: "Beaten in 1974, 1978 and 2010." }
    ]
  }
];
