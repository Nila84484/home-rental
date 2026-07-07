document.addEventListener("DOMContentLoaded", () => {
    

    window.switchSubview = switchSubview;
    window.showPortal = showPortal;
    window.showLogin = showLogin;

    // Initialize individual modules
    initLogin();
    initAddHouse();
    initEditHouse();

    // Check Session on Start
    checkUserAuthOnLoad();

    async function checkUserAuthOnLoad() {
        const res = await fetch('/api/check-auth');
        const data = await res.json();
        if (data.loggedIn) {
            showPortal(data.user);
        } else {
            showLogin();
        }
    }

    // View Switching Controllers
    function showPortal(username) {
        document.getElementById("login-view").style.display = "none";
        document.getElementById("portal-view").style.display = "block";
        document.getElementById("user-display").innerText = username;
        switchSubview("dashboard");
        loadHousesDashboard();
    }

    function showLogin() {
        document.getElementById("login-view").style.display = "block";
        document.getElementById("portal-view").style.display = "none";
        document.getElementById("login-form").reset();
    }

    function switchSubview(viewName) {
        document.getElementById("dashboard-subview").style.display = viewName === "dashboard" ? "block" : "none";
        document.getElementById("add-subview").style.display = viewName === "add" ? "block" : "none";
        document.getElementById("edit-subview").style.display = viewName === "edit" ? "block" : "none";
    }

    // Button Event Listeners for Navigation
    document.getElementById("show-add-btn").addEventListener("click", () => switchSubview("add"));
    
    document.querySelectorAll(".back-to-dash-btn").forEach(btn => {
        btn.addEventListener("click", () => switchSubview("dashboard"));
    });

    document.getElementById("logout-btn").addEventListener("click", async () => {
        await fetch('/api/logout');
        showLogin();
    });
});