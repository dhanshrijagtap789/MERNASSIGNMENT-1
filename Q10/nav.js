window.onscroll = function(){

  var n = document.getElementById("nav");

  // agar 50px se jyada scroll hua
  if(window.scrollY > 50){
    n.style.background = "black";   // color change
  }
  else{
    n.style.background = "transparent";  // normal
  }
}
