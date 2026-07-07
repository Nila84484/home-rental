function initEditHouse() {
    const editHouseForm = document.getElementById("edit-house-form");
    if (!editHouseForm) return;

    editHouseForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const id = document.getElementById("edit-id").value;
        const title = document.getElementById("edit-title").value;
        const price = document.getElementById("edit-price").value;
        const location = document.getElementById("edit-location").value;
        const description = document.getElementById("edit-description").value;

        try {
            await fetch(`/api/houses/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, price, location, description })
            });

            switchSubview("dashboard");
            loadHousesDashboard();
        } catch (err) {
            console.error("Edit House Error:", err);
        }
    });
}

async function handleEditClick(id) {
    try {
        const res = await fetch(`/api/houses/${id}`);
        const house = await res.json();

        document.getElementById("edit-id").value = house.id;
        document.getElementById("edit-title").value = house.title;
        document.getElementById("edit-price").value = house.price;
        document.getElementById("edit-location").value = house.location;
        document.getElementById("edit-description").value = house.description || '';

        switchSubview("edit");
    } catch (err) {
        console.error("Error fetching single house data:", err);
    }
}