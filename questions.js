// Edit this file to change the quiz. Each question has:
//   q: the question, a: the answer, note: optional extra line shown with the answer.
const ROUNDS = [
  {
    name: "The Year 2026",
    questions: [
      { q: "Which country welcomed a record 90 million tourists by the end of October 2026, closing in on France as the world's most visited?", a: "Spain", note: "France had 102 million in all of 2025. Its 2026 count isn't out yet." },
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
      { q: "Before it was famous for chewing gum, what did the American company Wrigley sell when it started in 1891?", a: "Soap", note: "Then baking powder. The gum was a free gift that became more popular than the product." },
      { q: "Which country has the most islands in the world?", a: "Sweden", note: "About 267,570, and most of them are uninhabited." },
      { q: "Americans celebrate on July 4, but on which date in 1776 did Congress actually vote for independence?", a: "July 2", note: "John Adams predicted July 2 would be the great national holiday." },
      { q: "Which fish is an ingredient in traditional Worcestershire sauce?", a: "Anchovies" },
      { q: "In which country is it illegal to keep just one guinea pig, because it would get lonely?", a: "Switzerland", note: "There is even a service that rents out companion guinea pigs." },
      { q: "Which country has the most pyramids?", a: "Sudan", note: "At least 230, against 120 to 140 in Egypt." },
      { q: "Which country has played in the most men's World Cup finals without ever winning one?", a: "The Netherlands", note: "Beaten in 1974, 1978 and 2010." },
      { q: "Which animal, not a monkey or ape, has fingerprints almost identical to a human's?", a: "The koala", note: "They are hard to tell apart even under a microscope." },
      { q: "Which gas is used in cans of whipped cream?", a: "Laughing gas", note: "Nitrous oxide, the same gas dentists use to relax you." },
      { q: "In Home Alone, what is the secret behind the photo of Buzz's girlfriend?", a: "It's a boy dressed as a girl", note: "The director thought it would be cruel to use a real girl for the joke." }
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
      { q: "Three films share the record of 11 Oscars. Name one of them.", a: "Ben-Hur, Titanic or The Return of the King" },
      { q: "What is Scotland's national animal?", a: "The unicorn" }
    ]
  }
];
