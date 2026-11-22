/*
Tee sovellus, joka hakee satunnaisen Chuck Norris -vitsin ja tulostaa sen konsoliin. (2p)
Käytettävä rajapinta: chucknorris.io
Lähetä pyyntö osoitteeseen https://api.chucknorris.io/jokes/random ja tulosta konsoliin pelkkä vitsi 
(eli value-ominaisuuden arvo).
Lomaketta ei tarvita.
*/

"use strict"

async function fetchData() {
    try {
        const response = await fetch("https://api.chucknorris.io/jokes/random");
        const data = await response.json();
        console.log(data.value);
    } catch (error) {
        console.log(error.message);
    }
}
fetchData();