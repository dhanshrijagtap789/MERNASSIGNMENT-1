// add number/operator
function press(val){
  document.getElementById("result").value += val;
}

// calculate result
function calculate(){
  let x = document.getElementById("result").value;
  document.getElementById("result").value = eval(x);
}

// clear screen
function clearData(){
  document.getElementById("result").value = "";
}
