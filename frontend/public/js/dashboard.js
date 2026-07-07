async function loadHousesDashboard() {
    const housesGrid = document.getElementById("houses-grid");
    if (!housesGrid) return;

    try {
        const res = await fetch('/api/houses');
        const houses = await res.json();
        
        housesGrid.innerHTML = "";
        if (houses.length === 0) {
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
                        <button class="btn btn-edit" onclick="handleEditClick(${house.id})">Edit</button>
                        <button class="btn btn-delete" onclick="handleDeleteClick(${house.id})">Delete</button>
                    </div>
                </div>
            `;
            housesGrid.appendChild(card);
        });
    } catch (err) {
        console.error("Error loading dashboard data:", err);
    }
}

// DELETE BUTTON CLICK FUNCTION
async function handleDeleteClick(id) {
    if (confirm("Are you sure you want to delete this house?")) {
        try {
            await fetch(`/api/houses/${id}`, { method: 'DELETE' });
            loadHousesDashboard(); 
        } catch (err) {
            console.error("Delete Error:", err);
        }
    }
}