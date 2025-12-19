document.addEventListener("DOMContentLoaded", function() {
    // keeping 'app-status' ID constant so it links to HTML correctly
    const statusBox = document.getElementById("app-status");
    
    // Logic remains the same
    const sessionId = Math.random().toString(36).substring(2, 10).toUpperCase();
    const deployTime = new Date().toLocaleString();

    // AMENDED STRINGS:
    // "Status" -> "System Health"
    // "Session ID" -> "Trace Identifier"
    // "Client Time" -> "Local Timestamp"
    statusBox.innerHTML = `
        <div><strong>System Health:</strong> Optimal 🟢</div>
        <div style="margin-top: 8px;"><strong>Trace Identifier:</strong> ${sessionId}</div>
        <div style="margin-top: 8px; color: #666;"><strong>Local Timestamp:</strong> ${deployTime}</div>
    `;

    console.log(`System Monitor Started. Trace ID: ${sessionId}`);
});