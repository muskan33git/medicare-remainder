const medicineForm = document.getElementById("medicineForm");
const medicineList = document.getElementById("medicineList");

let medicines = JSON.parse(localStorage.getItem("medicines")) || [];

// Display medicines when page loads
displayMedicines();

// Add Medicine
medicineForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const medicineName = document.getElementById("medicineName").value.trim();
    const dosage = document.getElementById("dosage").value.trim();
    const time = document.getElementById("time").value;
    const notes = document.getElementById("notes").value.trim();

    const medicine = {
        id: Date.now(),
        medicineName,
        dosage,
        time,
        notes,
        completed: false
    };

    medicines.push(medicine);

    saveMedicines();
    displayMedicines();

    medicineForm.reset();
});

// Display Medicines
function displayMedicines() {

    medicineList.innerHTML = "";

    if (medicines.length === 0) {
        medicineList.innerHTML = `
        <p style="text-align:center;color:gray;">
            No medicine reminders added yet.
        </p>`;
        return;
    }

    medicines.forEach((medicine) => {

        const card = document.createElement("div");
        card.className = "medicine-card";

        if (medicine.completed) {
            card.classList.add("completed");
        }

        card.innerHTML = `
            <h3>💊 ${medicine.medicineName}</h3>

            <p><strong>Dosage:</strong> ${medicine.dosage}</p>

            <p><strong>Reminder:</strong> ${medicine.time}</p>

            <p><strong>Notes:</strong> ${medicine.notes || "No Notes"}</p>

            <div class="actions">

                <button class="complete-btn"
                    onclick="toggleComplete(${medicine.id})">
                    ${medicine.completed ? "Completed ✔" : "Mark as Taken"}
                </button>

                <button class="delete-btn"
                    onclick="deleteMedicine(${medicine.id})">
                    Delete
                </button>

            </div>
        `;

        medicineList.appendChild(card);

    });

}

// Toggle Complete
function toggleComplete(id) {

    medicines = medicines.map((medicine) => {

        if (medicine.id === id) {
            medicine.completed = !medicine.completed;
        }

        return medicine;

    });

    saveMedicines();
    displayMedicines();

}

// Delete Medicine
function deleteMedicine(id) {

    if (confirm("Delete this reminder?")) {

        medicines = medicines.filter(
            medicine => medicine.id !== id
        );

        saveMedicines();
        displayMedicines();

    }

}

// Save to Local Storage
function saveMedicines() {

    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );

}