
function showQRModal() {
    document.getElementById("qrModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("qrModal").style.display = "none";
}

window.addEventListener("click", function(event) {
    const modal = document.getElementById("qrModal");

    if (event.target === modal) {
        closeModal();
    }
});

function shareContent() {
    if (navigator.share) {
        navigator.share({
            title: "Shabir Ali | Software Engineer",
            text: "Connect with Shabir Ali.",
            url: "https://www.shabirali.me/shabirali.html"
        }).catch(() => {});
    } else {
        navigator.clipboard.writeText("https://www.shabirali.me");
        alert("Profile link copied!");
    }
}
