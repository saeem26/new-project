function handleLogin(event) {
    event.preventDefault();
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    if (!username || !password) {
        message.textContent = "⚠️ Please fill in all fields";
        message.style.color = "#dc3545";
        message.style.display = "block";
        message.style.backgroundColor = "#f8d7da";
        message.style.borderLeft = "4px solid #dc3545";
        message.style.paddingLeft = "12px";
        return;
    }

    if (username === "saeem" && password === "2646") {
        message.textContent = "✓ Login successful! Redirecting...";
        message.style.color = "#155724";
        message.style.display = "block";
        message.style.backgroundColor = "#d4edda";
        message.style.borderLeft = "4px solid #28a745";
        message.style.paddingLeft = "12px";
        
        // Smooth transition
        setTimeout(() => {
            document.body.style.opacity = "0";
            document.body.style.transition = "opacity 0.5s ease-out";
            setTimeout(() => {
                window.location.href = "add_employee.html";
            }, 500);
        }, 500);
    } else {
        message.textContent = "❌ Invalid username or password";
        message.style.color = "#dc3545";
        message.style.display = "block";
        message.style.backgroundColor = "#f8d7da";
        message.style.borderLeft = "4px solid #dc3545";
        message.style.paddingLeft = "12px";
        message.style.animation = "shake 0.4s ease-in-out";
        message.style.animationIterationCount = "1";
        setTimeout(() => {
            message.style.animation = "";
        }, 400);
    }
}
