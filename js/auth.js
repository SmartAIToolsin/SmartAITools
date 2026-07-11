document.addEventListener("DOMContentLoaded", () => {

    const userArea = document.getElementById("userArea");
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");

    const user = JSON.parse(localStorage.getItem("user"));

    if(user){

        if(loginBtn) loginBtn.style.display="none";
        if(registerBtn) registerBtn.style.display="none";

        userArea.innerHTML=`

            <span class="user-name">👋 ${user.name}</span>

            <button id="logoutBtn" class="btn logout-btn">Logout</button>

        `;

        document.getElementById("logoutBtn").onclick=function(){

            localStorage.removeItem("user");

            location.reload();

        };

    }

});