function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // Simple credentials (can improve later)
  if (user === "admin" && pass === "admin123") {
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    document.getElementById("error").innerText = "Invalid credentials";
  }
}
