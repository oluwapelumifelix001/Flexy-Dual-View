let Getname = JSON.parse(localStorage.getItem("loginUsers"));
if(Getname) {
    document.getElementById('Welcomed').innerText = `Welcome, ${Getname.firstname}`;
}
else {
            window.location.href = 'signin.html'
}
let btn = document.getElementById('btn')

let logOut = () => {
    alert('Logging Out ')
    btn.textContent = 'Loading...'
        localStorage.removeItem('loginUsers')
    setTimeout(() => {
        window.location.href = 'signin.html'
    }, 2000)
    btn.textContent = 'Loading...'
    localStorage.removeItem('loginUsers')
}