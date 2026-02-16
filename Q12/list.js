// add task when press Enter
document.getElementById("task").addEventListener("keydown", function(e){

  if(e.key === "Enter"){
    
    let li = document.createElement("li");
    li.innerHTML = this.value + " <button onclick='this.parentElement.remove()'>X</button>";
    
    document.getElementById("list").appendChild(li);
    this.value = "";
  }
});
