/*Lisää HTML-koodia innerHTML-ominaisuuden (property) avulla. (2p)
Lisää seuraava HTML-koodi elementtiin, jolla on id="target":
<li>First item</li>
<li>Second item</li>
<li>Third item</li>
Lisää samalle elementille luokka my-list.*/

"use strict";

const targetment = document.getElementById("target");

targetment.innerHTML = 
`<li>First item</li>
<li>Second item</li>
<li>Third item</li>`;


targetment.classList.add("my-list");
