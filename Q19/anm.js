var text = "Hello Everyone";   // Ye text screen par show hoga

var count = 0;   // Ye batata hai kaunsa letter print karna hai

var show = setInterval(function() {   // Ye function baar-baar chalega

  document.getElementById("text").innerHTML += text[count];   // Ek letter add ho raha hai

  count++;   // Count ko 1 se badha rahe hai

  if (count == text.length) {   // Agar pura text print ho gaya

    clearInterval(show);   // To animation stop kar do
  }

}, 200);   // Har 200 millisecond me next letter aayega
