// night mode button
var themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("night");

  if (document.body.classList.contains("night")) {
    themeBtn.textContent = "Switch to day mode";
  } else {
    themeBtn.textContent = "Switch to night mode";
  }
});

// contact form validation
var form = document.getElementById("contactForm");
var formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMsg.textContent = "Please fill in all the fields.";
    formMsg.className = "error";
    return;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    formMsg.textContent = "Please enter a valid email address.";
    formMsg.className = "error";
    return;
  }

  formMsg.textContent = "Thanks " + name + ", we got your message!";
  formMsg.className = "success";
  form.reset();
});
