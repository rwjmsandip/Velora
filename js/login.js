document.getElementById("myform").addEventListener("submit", (e) => {
  e.preventDefault();

  let getuser = JSON.parse(localStorage.getItem("user"));

  let userData = {
    username: document.getElementById("userName").value,
    password: document.getElementById("Password").value,
  };

  if (
    userData.username === getuser.email &&
    userData.password === getuser.password
  ) {
    alert("User Login Successfully.");
    window.location.href = "../index.html"
  } else {
    alert("username or password wrong!");
  }
  e.currentTarget.reset();
});
