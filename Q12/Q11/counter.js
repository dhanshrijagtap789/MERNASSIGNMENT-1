// starting value
let num = 0;

// increase
function add(){
  num++;
  document.getElementById("count").innerText = num;
}

// decrease
function sub(){
  num--;
  document.getElementById("count").innerText = num;
}

// reset
function reset(){
  num = 0;
  document.getElementById("count").innerText = num;
}
