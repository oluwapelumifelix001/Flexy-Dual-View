let users = JSON.parse(localStorage.getItem("users")) || [];
function sigInBtn() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let btn = document.getElementById("btn")

    if (email === "" || password === "") {
        alert("Please fill in all fields.");
    }
    else {
        let check = users.find(user => user.email === email && user.password === password);
        if (check) {
            btn.textContent = 'loading ...'
            localStorage.setItem("loginUsers", JSON.stringify(check));
            alert("Sign in successful! Welcome back.");
            setTimeout(() => {
                window.location.href = "./dashboard.html"
            }, 1000);
            
        }
        else {
            alert('Invalid Credentials')
            btn.textContent = 'Sign In'
            document.getElementById('email').value = ""
            document.getElementById('password').value = ""
        }
    }
}

