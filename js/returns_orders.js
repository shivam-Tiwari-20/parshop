document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');

    // Prevent default submission to simulate behavior
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop page reload
        
        const inputValue = emailInput.value.trim();

        if (inputValue === "") {
            alert("Please enter a mobile number or email address.");
            emailInput.focus();
        } else {
            // Simulated success state
            console.log("Proceeding with: ", inputValue);
            alert("Form submitted! (Simulation)");
            // In a real application, this is where you would send the data to your backend
        }
    });

    // Optional: Maintain focus style programmatically if needed
    emailInput.addEventListener('focus', function() {
        this.style.boxShadow = "0 0 0 3px #c8f3fa";
        this.style.borderColor = "#007185";
    });
});