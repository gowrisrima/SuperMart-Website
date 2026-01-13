// REGISTER FUNCTION
function register() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  // Get existing users
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if email already exists
  const exists = users.find(u => u.email === email);
  if (exists) {
    alert("User already registered!");
    return;
  }

  // Save new user
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Please login.");
  window.location.href = "login.html";
}


// LOGIN FUNCTION
function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  // Save logged-in user info
  localStorage.setItem("username", user.name);
  localStorage.setItem("userEmail", user.email);

  alert("Login successful!");
  window.location.href = "index.html";
}


// LOGOUT FUNCTION (used globally)
function logout() {
  localStorage.removeItem("username");
  localStorage.removeItem("userEmail");
  window.location.href = "index.html";
}
