document.getElementById('adminLoginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const adminID = document.getElementById('admin-id').value;
    const password = document.getElementById('password').value;

    // Dummy admin credentials
    const validAdminID = "1234";
    const validPassword = "anshika";

    if (adminID === validAdminID && password === validPassword) {
        alert("Login Successful!");
        window.location.href = "admin_dashboard.html";  // Redirect to dashboard
    } else {
        alert("Invalid Admin ID or Password");
    }
});
