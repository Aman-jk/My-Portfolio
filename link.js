function copyLink(event) {
    event.preventDefault();
    const url = window.location.href; // Ye aapka current portfolio link utha lega
    navigator.clipboard.writeText(url).then(() => {
        const text = document.getElementById('linkText');
        text.innerText = "Link Copied! ✅";
        text.style.color = "#20c997";
        
        // 2 second baad wapas normal text kar dega
        setTimeout(() => {
            text.innerText = "Copy Live Link";
            text.style.color = "";
        }, 2000);
    });
}