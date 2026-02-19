let currentPlan = "free";
let uploadCount = 0;

function selectPlan(plan) {
    currentPlan = plan;
    uploadCount = 0;
    alert("You selected the " + plan + " plan.");
}

function uploadArt() {
    const message = document.getElementById("uploadMessage");

    if (currentPlan === "free" && uploadCount >= 1) {
        message.innerHTML = "Free plan limit reached. Upgrade to upload more.";
        return;
    }

    if (currentPlan === "normal" && uploadCount >= 10) {
        message.innerHTML = "Normal plan limit reached. Upgrade to Premium.";
        return;
    }

    uploadCount++;
    message.innerHTML = "Artwork uploaded successfully!";
}

function postComment() {
    const commentBox = document.getElementById("commentBox");
    const commentsSection = document.getElementById("commentsSection");

    if (commentBox.value.trim() !== "") {
        const newComment = document.createElement("p");
        newComment.textContent = commentBox.value;
        commentsSection.appendChild(newComment);
        commentBox.value = "";
    }
}
