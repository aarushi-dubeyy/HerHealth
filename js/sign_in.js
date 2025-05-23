document.getElementById('loginForm').addEventListener('submit', async function(event) {
  event.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');

  // Clear previous errors
  emailError.textContent = '';
  passwordError.textContent = '';

  // Basic validation
  if (!email) {
      emailError.textContent = 'Please enter your email.';
      return;
  }
  if (!password) {
      passwordError.textContent = 'Please enter your password.';
      return;
  }

  // API call for login
  try {
      const response = await fetch('http://localhost:5002/patient/login', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
          alert('Login successful!');
          window.location.href = 'index1.html';  // Redirect on success
      } else {
          alert(data.message || 'Invalid credentials. Please try again.');
      }
  } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
  }
});
