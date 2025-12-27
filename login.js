const container = document.querySelector('.container');
const signUpBtn = document.getElementById('signUpBtn');
const signInBtn = document.getElementById('signInBtn');

signUpBtn.addEventListener('click', () => {
    container.classList.add('active');
});

signInBtn.addEventListener('click', () => {
    container.classList.remove('active');
});


document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (password.length < 6) {
        document.getElementById('loginError').innerText =
            "Password must be at least 6 characters";
    } else {
        document.getElementById('loginError').innerText = "";
        alert("Login Successful!");
    }
});


document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('signupPassword').value;

    if (password.length < 6) {
        document.getElementById('signupError').innerText =
            "Password must be at least 6 characters";
    } else {
        document.getElementById('signupError').innerText = "";
        alert("Signup Successful!");
    }
});
