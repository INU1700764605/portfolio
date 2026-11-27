// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form opens the visitor's email app with the message filled in.
// Change the email address below to yours.
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("name").value;
  var message = document.getElementById("message").value;
  var subject = encodeURIComponent("Portfolio message from " + name);
  var body = encodeURIComponent(message);
  window.location.href = "mailto:youremail@example.com?subject=" + subject + "&body=" + body;
});
