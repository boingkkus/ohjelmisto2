
/*Lisää HTML-koodia innerHTML-ominaisuuden avulla. (2p)
Lisää seuraava HTML-koodi elementtiin, jolla on id="target". 
Lisää names-taulukon arvot <li>-elementteihin for-silmukassa. 
```html
John
Paul
Jones
```
*/


'use strict';
const names = ['John', 'Paul', 'Jones'];

const target = document.getElementById("target");

let html = "";

for (let name of names) {
    html += `<li>${name}</li>`;
}

target.innerHTML = html;
