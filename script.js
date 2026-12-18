let count = 0;

function addToCart(dressName) {
    count++;

    document.getElementById("cartCount").innerText = count;

    alert(dressName + " added to cart!");
}
function searchDress() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let dresses = document.getElementsByClassName("dress");

    for (let i = 0; i < dresses.length; i++) {

        let name = dresses[i].getElementsByTagName("h2")[0].innerText.toLowerCase();

        if (name.includes(input)) {
            dresses[i].style.display = "block";
        }
        else {
            dresses[i].style.display = "none";
        }
    }
}
function editProfile() {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        document.querySelector(".profile-card h2").innerText = name;
        alert("Profile updated successfully!");
    }
}
function showOrders() {
    alert("My Orders\n\nNo orders yet!\nStart shopping to place your first order.");
}

function openSettings() {
    alert("Settings\n\n1. Account Settings\n2. Privacy Settings\n3. Notification Settings");
}

function logout() {
    alert("You have logged out successfully!");
}

function sendMessage() {

    let name = document.getElementById("contactName").value;
    let email = document.getElementById("contactEmail").value;
    let message = document.getElementById("contactMessage").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the details!");
    }
    else {
        alert("Thank you for contacting My Shop!");
    }
}

function submitFeedback() {

    let name = document.getElementById("feedbackName").value;
    let email = document.getElementById("feedbackEmail").value;
    let rating = document.getElementById("feedbackRating").value;
    let message = document.getElementById("feedbackMessage").value;

    if (name === "" || email === "" || rating === "" || message === "") {
        alert("Please fill all the fields!");
    }
    else {
        alert("Thank you " + name + "! Your feedback has been submitted.");

        document.getElementById("feedbackName").value = "";
        document.getElementById("feedbackEmail").value = "";
        document.getElementById("feedbackRating").value = "";
        document.getElementById("feedbackMessage").value = "";
    }
}
