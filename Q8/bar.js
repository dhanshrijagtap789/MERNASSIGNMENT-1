var bar = document.getElementById("bar");
var count = 0;

var run = setInterval(function(){

  if(count >= 80){
    clearInterval(run);        // 80 par stop
    
  }
else{
    count++;
    bar.style.width = count + "%";   // width 0-80
    bar.innerHTML = count + "%";     // number 0-80
  }

}, 30);// har 30 millisecond me function chalega (animation speed)
