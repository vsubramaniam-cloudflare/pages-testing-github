document.addEventListener("DOMContentLoaded", function() {
    const contentDiv = document.getElementById("content");

    // --- CONFIGURATION ---
    // Change this value to: "main", "deployment", "staging", or "development"
    // based on which branch you are simulating for the upload.
    const currentBranch = "development"; 
    // ---------------------

    let message = "";
    let color = "";

    if (currentBranch === "main") {
        message = "You are on the PRODUCTION (Main) Branch.";
        color = "#2c7cb0"; // Blue
    } 
    else if (currentBranch === "deployment") {
        message = "You are on the DEPLOYMENT Branch.";
        color = "#e03b3b"; // Red
    } 
    else if (currentBranch === "staging") {
        message = "You are on the STAGING (Preview) Branch.";
        color = "#2cb058"; // Green
    } 
    else if (currentBranch === "development") {
        message = "You are on the DEVELOPMENT Branch.";
        color = "#8833cc"; // Purple
    } 
    else {
        message = "Unknown / Other Branch";
        color = "#666"; // Grey
    }

    contentDiv.innerHTML = `
        <h2 style="color: ${color}">${currentBranch.toUpperCase()}</h2>
        <p>${message}</p>
        <div class="badge" style="background-color: ${color}">Branch: ${currentBranch}</div>
        <p style="font-size: 0.8rem; color: #999; margin-top: 20px;">v1.3 - All Branches Included</p>
    `;
    
    console.log(`Loaded logic for branch: ${currentBranch}`);
});