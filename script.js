(function () {
  // nav toggle
  var btn = document.getElementById("navToggle");
  var nav = document.getElementById("navLinks");
  if(btn && nav){
    btn.onclick = function(){
      btn.classList.toggle("is-open");   // for cross icon
      nav.classList.toggle("is-open");
    };
  }

  // testimonial slider
  var cards = document.querySelectorAll(".testimonial-card");
  var prev = document.getElementById("testimonialPrev");
  var next = document.getElementById("testimonialNext");
  var i = 0;
  function showCard(n){
    for(var j = 0; j < cards.length; j++){
      cards[j].classList.remove("testimonial-card-highlight");
    }
    cards[n].classList.add("testimonial-card-highlight");
    i = n;
  }
  if(prev && next){
    prev.onclick = function(){
      i--;
      if (i < 0) i = cards.length - 1;
      showCard(i);
    };
    next.onclick = function(){
      i++;
      if(i >= cards.length) i = 0;
      showCard(i);
    };
  }

  // email validation
  var form = document.getElementById("signupForm");
  var email = document.getElementById("signupEmail");
  var msg = document.getElementById("signupMessage");
  if (form) {
    form.onsubmit = function(e){
      e.preventDefault();
      if(email.value == "" || email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1 || email.value.indexOf("@") > email.value.lastIndexOf(".")){
        msg.innerHTML = "Enter valid email";
      }else{
        msg.innerHTML = "Submitted!";
        form.reset();
      }
    };
  }
})();