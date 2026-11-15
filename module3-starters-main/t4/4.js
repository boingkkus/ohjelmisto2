
/*
Lisää HTML-koodia metodien createElement() ja appendChild() avulla. (2p)
Lisää seuraava HTML-koodi elementtiin, jolla on id="target". 
Lisää students-taulukon arvot <option>-elementteihin for-silmukassa.
<option value="2345768">John</option>
<option value="2134657">Paul</option>
<option value="5423679">Jones</option>
*/

'use strict';

const students = [
  {
    name: 'John',
    id: '2345768',
  },
  {
    name: 'Paul',
    id: '2134657',
  },
  {
    name: 'Jones',
    id: '5423679',
  },
];


const target = document.getElementById("target");

for (let student of students) {
  const option = document.createElement("option");
  const name = document.createTextNode(student.name);
  option.appendChild(name);
  option.value = student.id;
  target.appendChild(option);
};
