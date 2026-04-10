var fullName = document.querySelector('#fullName')
var gender = document.querySelector('#gender')
var email = document.querySelector('#email')
var phone = document.querySelector('#phone')
var profile = document.querySelector('#profile')

fullName.innerHTML = "Loading..."
gender.innerHTML = "Loading..."
email.innerHTML = "Loading..."
phone.innerHTML = "Loading..."

async function fetchUser() {
    const rawRes = await fetch('https://randomuser.me/api/')
    const data = await rawRes.json()
    const user = data.results[0]

    console.log(user)

    profile.src = user.picture.large
    email.innerHTML = user.email
    phone.innerHTML = user.phone
    gender.innerHTML = user.gender
    fullName.innerHTML = `${user.name.title} ${user.name.first} ${user.name.last}`
}
fetchUser()