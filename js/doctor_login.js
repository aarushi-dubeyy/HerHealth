document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("doctorLoginForm").addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent form submission

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const loginError = document.getElementById("loginError");

        loginError.textContent = ""; // Clear previous errors

        if (!email || !password) {
            loginError.textContent = "Email and password are required!";
            return;
        }

        // Send login request
        fetch("http://localhost:5002/doctor-login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })
        .then(response => response.json())
        .then(data => {
            console.log("Login API response:", data); // Debugging

            if (data.success) {
                localStorage.setItem("doctor_id", data.doctor_id); // Store doctor ID
                window.location.href = "doctor_dashboard.html"; // Redirect to dashboard
            } else {
                loginError.textContent = data.message;
            }
        })
        .catch(error => {
            console.error("Login error:", error);
            loginError.textContent = "Server error. Try again.";
        });
    });
});
