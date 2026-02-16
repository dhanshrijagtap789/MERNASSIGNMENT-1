
var images = document.querySelectorAll(".gallery img");//image select

for(var i=0; i<images.length; i++){//loop

  images[i].onmouseover = function(){/// mouse aayega to zoom
    this.style.transform = "scale(1.1)";
  }

  images[i].onmouseout = function(){// // mouse hat jayega to normal
    this.style.transform = "scale(1)";
  }}
