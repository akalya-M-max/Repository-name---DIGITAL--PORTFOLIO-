// Contact form handling
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  // Simple message display
  if(name && email && message){
    document.getElementById("formMsg").textContent = "✅ Thank you, " + name + "! Your message has been sent.";
    document.getElementById("contactForm").reset();
  } else {
    document.getElementById("formMsg").textContent = "⚠️ Please fill all fields.";
    document.getElementById("formMsg").style.color = "red";
  }
});