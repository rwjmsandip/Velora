document.querySelector("#registrationForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let userData = {
    id: document.getElementById("userId").value,
    name: document.getElementById("userName").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  let user = JSON.stringify(userData);
  localStorage.setItem("user", user);
  e.currentTarget.reset();
  window.location.href = "./login.html";
  alert("User registration successful.");
});
