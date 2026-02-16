var form = document.getElementById("myForm");   // Form ko select kiya

form.onsubmit = function(event) {   // Jab form submit hoga

  event.preventDefault();   // Page reload hone se rokta hai

  var name = document.getElementById("name").value;   // Name ki value li
  var email = document.getElementById("email").value; // Email ki value li

  if (name == "") {   // Agar name empty hai
    alert("Please enter your name");   // Error message
  }

  else if (email == "") {   // Agar email empty hai
    alert("Please enter your email");
  }

  else if (email.indexOf("@") == -1) {   // Agar email me @ nahi hai
    alert("Email is not valid");
  }

  else {   // Agar sab sahi hai
    alert("Form submitted successfully");
  }

}
