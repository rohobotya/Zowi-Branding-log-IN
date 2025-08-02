
// ✅ Sample approved users (phone: password)
// You must update this manually from Google Form responses
const users = {
  "0968623529": "zowi123",
  "0912345678": "testpass"
};

function login() {
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();

  if (users[phone] && users[phone] === password) {
    // Login successful
    localStorage.setItem("loggedIn", "true");
    window.location.href = "home.html";
  } else {
    document.getElementById("error").innerText = "Invalid phone or password.";
  }

  return false;
}

// Auto-redirect if already logged in
if (localStorage.getItem("loggedIn") === "true") {
  window.location.href = "home.html";
}
