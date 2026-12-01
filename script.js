

const btnlogin = document.getElementById("btnlogin");

btnlogin.addEventListener("click", async () => {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (username === "" || password === "") {
        message.innerHTML = "Please fill all fields";
        message.style.color = "red";
        return;
    }

    try {

        const response = await fetch("https://authentication-server-ru8h.onrender.com/login", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const result = await response.json();

        message.textContent = result.message;

        if (result.success) {
            message.style.color = "green";
        } else {
            message.style.color = "red";
        }

    } catch (error) {

        message.innerHTML = "Cannot connect to server";
        message.style.color = "red";

        console.error(error);

    }

});
