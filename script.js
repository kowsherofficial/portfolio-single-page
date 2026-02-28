// set current year
document.getElementById("year").textContent = new Date().getFullYear();

// contact form handler
function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent("Portfolio contact from " + name);
  const body = encodeURIComponent(message + "\n\nContact email: " + email);

  window.location.href = `mailto:kowsherali.dpi@gmail.com?subject=${subject}&body=${body}`;
}