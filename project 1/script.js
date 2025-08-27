const form = document.getElementById('regForm');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  let fullname = document.getElementById('fullname').value.trim();
  let email = document.getElementById('email').value.trim();
  let phone = document.getElementById('phone').value.trim();
  let password = document.getElementById('password').value.trim();
  let confirmPassword = document.getElementById('confirmPassword').value.trim();

  let nameError = document.getElementById('nameError');
  let emailError = document.getElementById('emailError');
  let phoneError = document.getElementById('phoneError');
  let passwordError = document.getElementById('passwordError');
  let confirmError = document.getElementById('confirmError');

  nameError.innerText = "";
  emailError.innerText = "";
  phoneError.innerText = "";
  passwordError.innerText = "";
  confirmError.innerText = "";

  let isValid = true;

  if(fullname.length < 5){
    nameError.innerText = "Name must be at least 5 characters";
    isValid = false;
  }

  if(!email.includes("@")){
    emailError.innerText = "Enter a valid email";
    isValid = false;
  }

  if(phone.length !== 10 || isNaN(phone) || phone === "1234567890"){
    phoneError.innerText = "Enter a valid 10-digit phone number";
    isValid = false;
  }

  if(password.length < 8 || password.toLowerCase() === "password" || password.toLowerCase() === fullname.toLowerCase()){
    passwordError.innerText = "Password is not strong";
    isValid = false;
  }

  if(password !== confirmPassword){
    confirmError.innerText = "Passwords do not match";
    isValid = false;
  }

  if(isValid){
    alert("Form submitted successfully!");
    form.reset();
  }
});

document.querySelectorAll('input').forEach(input => {
  input.addEventListener('change', () => {
    form.dispatchEvent(new Event('submit'));
  });
});
