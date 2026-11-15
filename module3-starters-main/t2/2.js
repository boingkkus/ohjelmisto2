/*Lisää HTML-koodia metodien createElement() ja appendChild() avulla. (2p)
Lisää seuraava HTML-koodi elementtiin, jolla on id="target":
<li>First item</li>
<li>Second item</li>
<li>Third item</li>
Lisää luettelon toiselle <li>-elementille luokka my-item*/

"use strict";

const target = document.getElementById("target");

const li1 = document.createElement("li");
const teksti1 = document.createTextNode("First item");
li1.appendChild(teksti1);

const li2 = document.createElement("li");
const teksti2 = document.createTextNode("Second item");
li2.appendChild(teksti2);

li2.classList.add("my-item");

const li3 = document.createElement("li");
const teksti3 = document.createTextNode("Third item");
li3.appendChild(teksti3);

target.appendChild(li1);
target.appendChild(li2);
target.appendChild(li3);