const form = document.getElementById("form");
const successDiv = document.getElementById("success");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (form.checkValidity()) {
        form.style.display = "none"; 
        successDiv.style.display = "flex";

        setTimeout(() => {
            successDiv.style.display = "none";
            form.style.display = "block";
            form.reset(); 
        }, 5000);
    }
});
