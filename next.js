let form = document.getElementById("form");
let name = document.getElementById("name");
let email = document.getElementById("email");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  //How to store data
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    

    // go to the next page

    window.location.href = "output.html"
});
