function initAddHouse() {
    const addHouseForm = document.getElementById("add-house-form");
    if (!addHouseForm) return;

    addHouseForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = document.getElementById("add-title").value;
        const price = document.getElementById("add-price").value;
        const location = document.getElementById("add-location").value;
        const description = document.getElementById("add-description").value;

        try {
            await fetch('/api/houses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, price, location, description })
            });

            addHouseForm.reset();
            switchSubview("dashboard"); // Dashboard-க்கு மாற்றும் (main.js-ல் உள்ளது)
            loadHousesDashboard();      // டேட்டாவை ரீலோடு செய்யும்
        } catch (err) {
            console.error("Add House Error:", err);
        }
    });
}