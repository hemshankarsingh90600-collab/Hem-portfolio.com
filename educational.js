const modal = document.getElementById("pdfModal");
const pdfViewer = document.getElementById("pdfViewer");
const modalTitle = document.getElementById("modalTitle");
const newTabLink = document.getElementById("newTabLink");

// कार्ड पर क्लिक करने पर PDF खोलने का फंक्शन
function openPDF(pdfPath, title) {
    modalTitle.textContent = title;
    pdfViewer.src = pdfPath;
    newTabLink.href = pdfPath;
    modal.style.display = "flex";
}

// क्रॉस (×) बटन पर क्लिक करने पर बंद करना
function closePDF() {
    modal.style.display = "none";
    pdfViewer.src = ""; // मेमोरी साफ करने के लिए
}

// पॉप-अप के बाहर खाली जगह पर क्लिक करने से भी बंद हो जाएगा
window.addEventListener("click", function(event) {
    if (event.target === modal) {
        closePDF();
    }
});
