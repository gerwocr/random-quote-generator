// index.js
import { quotes } from "./quotes.js";

function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

console.log("Your random quote of the day :D");
console.log(getRandomQuote());
