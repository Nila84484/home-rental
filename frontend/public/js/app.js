document.addEventListener("DOMContentLoaded", () => {
    
    // UI Elements Selection
    const loginView = document.getElementById("login-view");
    const portalView = document.getElementById("portal-view");
    
    const dashboardSubview = document.getElementById("dashboard-subview");
    const addSubview = document.getElementById("add-subview");
    const editSubview = document.getElementById("edit-subview");
    
    const loginForm = document.getElementById("login-form");
    const addHouseForm = document.getElementById("add-house-form");
    const editHouseForm = document.getElementById("edit-house-form");
    const housesGrid = document.getElementById("houses-grid");
    
    // Initialize Page State
    checkUserAuth();

    // 1. CHECK LOGIN SESSION STATE
    async function checkUserAuth() {
        const res = await fetch('/api/check-auth');
        const data = await res.json();
        if (data.loggedIn) {
            showPortal(data.user);
        } else {
            showLogin();
        }
    }

    // 2. LOGIN LOGIC (JSON POST)
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (data.success) {
            showPortal(data.user);
        } else {
            const errDiv = document.getElementById("login-error");
            errDiv.style.display = "block";
            errDiv.innerText = data.message;
        }
    });

    // 3. GET AND RENDER HOUSES (JSON FETCH)
    async function loadHouses() {
        const res = await fetch('/api/houses');
        const houses = await res.json();
        
        housesGrid.innerHTML = "";
        if(houses.length === 0) {
            housesGrid.innerHTML = "<p>No houses available at the moment.</p>";
            return;
        }

        houses.forEach(house => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <img src="/images/house.jpg" alt="House">
                <div class="card-body">
                    <div class="card-title">${house.title}</div>
                    <div class="card-price">₹ ${house.price} / month</div>
                    <div class="card-text">📍 <b>Location:</b> ${house.location}</div>
                    <div class="card-text">${house.description || ''}</div>
                    <div class="card-actions">
                        <button class="btn btn-edit" onclick="openEditView(${house.id})">Edit</button>
                        <button class="btn btn-delete" onclick="deleteHouse(${house.id})">Delete</button>
                    </div>
                </div>
            `;
            housesGrid.appendChild(card);
        });
    }

    // 4. ADD HOUSE LOGIC (JSON POST)
    addHouseForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = document.getElementById("add-title").value;
        const price = document.getElementById("add-price").value;
        const location = document.getElementById("add-location").value;
        const description = document.getElementById("add-description").value;

        await fetch('/api/houses', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, price, location, description })
        });

        addHouseForm.reset();
        switchSubview("dashboard");
        loadHouses();
    });

    // 5. EDIT FORM DATA LOADING
    window.openEditView = async (id) => {
        const res = await fetch(`/api/houses/${id}`);
        const house = await res.json();

        document.getElementById("edit-id").value = house.id;
        document.getElementById("edit-title").value = house.title;
        document.getElementById("edit-price").value = house.price;
        document.getElementById("edit-location").value = house.location;
        document.getElementById("edit-description").value = house.description;

        switchSubview("edit");
    };

    // EDIT FORM SUBMIT LOGIC (JSON PUT)
    editHouseForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const id = document.getElementById("edit-id").value;
        const title = document.getElementById("edit-title").value;
        const price = document.getElementById("edit-price").value;
        const location = document.getElementById("edit-location").value;
        const description = document.getElementById("edit-description").value;

        await fetch(`/api/houses/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, price, location, description })
        });

        switchSubview("dashboard");
        loadHouses();
    });

    // 6. DELETE LOGIC (JSON DELETE)
    window.deleteHouse = async (id) => {
        if (confirm("Are you sure you want to delete this house?")) {
            await fetch(`/api/houses/${id}`, { method: 'DELETE' });
            loadHouses();
        }
    };

    // 7. LOGOUT LOGIC
    document.getElementById("logout-btn").addEventListener("click", async () => {
        await fetch('/api/logout');
        showLogin();
    });

    // --- VIEW CHANGING UTILITIES ---
    function showPortal(username) {
        loginView.style.display = "none";
        portalView.style.display = "block";
        document.getElementById("user-display").innerText = username;
        switchSubview("dashboard");
        loadHouses();
    }

    function showLogin() {
        loginView.style.display = "block";
        portalView.style.display = "none";
        document.getElementById("login-error").style.display = "none";
        loginForm.reset();
    }

    function switchSubview(viewName) {
        dashboardSubview.style.display = viewName === "dashboard" ? "block" : "none";
        addview = addSubview.style.display = viewName === "add" ? "block" : "none";
        editview = editSubview.style.display = viewName === "edit" ? "block" : "none";
    }

    // View Routing Buttons Connectors
    document.getElementById("show-add-btn").addEventListener("click", () => switchSubview("add"));
    document.querySelectorAll(".back-to-dash-btn").forEach(btn => {
        btn.addEventListener("click", () => switchSubview("dashboard"));
    });
});