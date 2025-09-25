let users = JSON.parse(localStorage.getItem("users")) || [];
const signUp = () => {
    let firstname = document.getElementById("Firstname").value;
    let lastname = document.getElementById("Lastname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let btn = document.getElementById("btn")

    if (firstname === "" || lastname === "" || email === "" || password === "") {
        alert("Please fill in all fields.");
        document.getElementById("Firstname").value = ""
        document.getElementById("Lastname").value = ""
        document.getElementById("email").value = ""
        document.getElementById("password").value = ""
        btn.textContent = 'Sign Up'
    }
    else {
        let userDetails = {
            firstname, lastname, email, password
        };

        let check = users.find((users) => users.email === email);
        if (check) {
            alert("User already exists. Please sign in.");
            document.getElementById("Firstname").value = ""
            document.getElementById("Lastname").value = ""
            document.getElementById("email").value = ""
            document.getElementById("password").value = ""
            btn.textContent = 'Sign Up'
        }
        else {
            btn.textContent = 'loading...'
            users.push(userDetails);
            localStorage.setItem("users", JSON.stringify(users));
            alert("Sign up successful! Please sign in.");
            setTimeout(() => {
                window.location.href = "./signin.html"
            }, 2000);


        }
    }
}

