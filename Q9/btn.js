function openPop(){
  document.getElementById("pop").style.display = "block";  // show
}

function closePop(){
  document.getElementById("pop").style.display = "none";   // hide
}

// outside click se close
window.onclick = function(e){
  var p = document.getElementById("pop");
  if(e.target == p){
    p.style.display = "none";
  }
}
