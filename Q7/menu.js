function toggleBox(){

  // box select kiya
  var b = document.getElementById("box");

  // agar hidden hai to show karo
  if(b.style.display == "none"){
    b.style.display = "block";
  }
  else{
    b.style.display = "none";  // warna hide karo
  }
}
