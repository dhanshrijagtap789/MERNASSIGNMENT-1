// update every second
setInterval(function(){

  let d = new Date();
  let time = d.getHours() + ":" + 
             d.getMinutes() + ":" + 
             d.getSeconds();

  document.getElementById("clock").innerText = time;

},1000);
