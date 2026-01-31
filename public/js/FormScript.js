document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();

  const data = {
    P_name: document.getElementById("p-name").value.trim(),
    P_id: document.getElementById("p-id").value.trim(),
    SurgeryDate: document.getElementById("Surgery-D").value.trim(),
    Surgery_Type: document.getElementById("Surgery-type").value.trim(),
    surgery_Duration: document.getElementById("surgery-Duration").value.trim(),
    surgery_room: document.getElementById("Surgery-room").value.trim(),
    d_name: document.getElementById("d-name").value.trim(),
    d_id: document.getElementById("d-id").value.trim(),
    anesthesia: document.getElementById("anesthesia").value.trim(),
    note: document.getElementById("note").value.trim()
  };

  let errors = [];

  if (!/^[A-Za-z\s]{5,20}$/.test(data.P_name)) errors.push("Patient name must be 5-20 letters.");
  if (!/^[A-Za-z\s]{5,20}$/.test(data.d_name)) errors.push("Doctor name must be 5-20 letters.");
  if (data.P_id.length !== 10) errors.push("Patient ID must be 10 digits.");
  if (data.d_id.length !== 10) errors.push("Doctor ID must be 10 digits.");
  if (data.Surgery_Type.length < 3 || data.Surgery_Type.length > 40) errors.push("Surgery Type must be 3-40 characters.");
  if (data.note.length > 550) errors.push("Note must not exceed 550 characters.");
  

  if (errors.length > 0) {
    alert("Please fix the following errors:\n" + errors.join("\n"));
    return;
  }

  fetch("/insertSurge", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then(response => {
      if (response.ok) {
        alert("Data inserted successfully!");
        document.getElementById("form").reset();
      } else {
        alert("Failed to insert data!");
      }
    })
    .catch(error => {
      console.error("Error:", error);
      alert("Something went wrong!");
    });
});
