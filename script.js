document.addEventListener('DOMContentLoaded', () => {
    // Show/Hide Password functionality (for login page)
    const loginPasswordInput = document.getElementById('password');
    const loginPasswordToggle = document.getElementById('password-toggle');

    if (loginPasswordInput && loginPasswordToggle) {
        loginPasswordToggle.addEventListener('click', () => {
            const type = loginPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            loginPasswordInput.setAttribute('type', type);
            loginPasswordToggle.classList.toggle('bx-show-alt');
            loginPasswordToggle.classList.toggle('bx-hide');
        });
    }

    // Password validation checklist for registration form
    const regPassword = document.getElementById('reg-password');
    if (regPassword) {
        const passwordInputBox = regPassword.closest('.input-box');
        const passwordGroup = regPassword.closest('.password-group');
        const validationContainer = document.createElement('div');
        validationContainer.id = 'password-validation';
        
        if (passwordGroup && passwordInputBox) {
            passwordInputBox.after(validationContainer);
        }

        regPassword.addEventListener('keyup', () => {
            const value = regPassword.value;
            const messages = [];

            // Check for each requirement
            messages.push(value.length >= 8 ? '✓ At least 8 characters' : '✗ At least 8 characters');
            messages.push(/[a-z]/.test(value) ? '✓ Lowercase letter' : '✗ Lowercase letter');
            messages.push(/[A-Z]/.test(value) ? '✓ Uppercase letter' : '✗ Uppercase letter');
            messages.push(/\d/.test(value) ? '✓ Digit' : '✗ Digit');
            messages.push(/[^\w\d\s]/.test(value) ? '✓ Symbol' : '✗ Symbol');

            validationContainer.innerHTML = messages.map(msg => `<p>${msg}</p>`).join('');
        });
    }

    // Confirm password matching
    const confirmPassword = document.getElementById('confirm-password');
    const registerForm = document.querySelector('.wrapper form[action="/register"]');

    if (regPassword && confirmPassword && registerForm) {
        const confirmPasswordInputBox = confirmPassword.closest('.input-box');
        const confirmErrorDiv = document.createElement('div');
        confirmErrorDiv.style.color = '#ff4d4d';
        confirmErrorDiv.style.fontSize = '13px';
        confirmErrorDiv.style.marginTop = '5px';
        confirmErrorDiv.style.paddingLeft = '10px';
        confirmPasswordInputBox.after(confirmErrorDiv);

        const validateConfirmPassword = () => {
            if (confirmPassword.value !== regPassword.value) {
                confirmErrorDiv.textContent = "✗ Passwords do not match.";
                confirmPassword.setCustomValidity("Passwords don't match.");
            } else {
                confirmErrorDiv.textContent = "";
                confirmPassword.setCustomValidity('');
            }
        };

        regPassword.addEventListener('keyup', validateConfirmPassword);
        confirmPassword.addEventListener('keyup', validateConfirmPassword);

        registerForm.addEventListener('submit', (event) => {
            if (regPassword.value !== confirmPassword.value) {
                event.preventDefault();
                validateConfirmPassword();
            }
        });
    }

    // New code to handle login redirection
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            // This prevents the form from submitting in the traditional way
            event.preventDefault();
            
            // In a real application, you would send the data to a server
            // and only redirect if the login is successful.
            
            // For now, we'll just redirect the user
            console.log("Login form submitted. Redirecting...");
            window.location.href = "https://dompogs.github.io/Calculator-ni-dompogs/"; // Change "dashboard.html" to your desired link
        });
    }
});