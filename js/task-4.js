const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { email, password } = event.target.elements;

  if (email.value.trim() === "" || password.value.trim() === "") {
    return alert("All form fields must be filled in");
  }

  const formData = {
    email: email.value.trim(),
    password: password.value.trim(),
  };

  console.log(formData);
  event.target.reset();
});