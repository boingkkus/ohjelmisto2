/*
Tee sovellus, joka hakee tietoja syöttämästäsi TV-sarjasta ja tulostaa ne konsoliin.
*/

"use strict";

async function fetchData() {
  try {
    const response = await fetch(
      "https://api.tvmaze.com/search/shows?q=emmerdale",
    );
    if (!response.ok) {
      throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
    }
    const data = await response.json();
    console.log("Haettu data:", data);
    return data; 
  } catch (error) {
    console.error("Virhe datan haussa:", error);
  }
}
fetchData();