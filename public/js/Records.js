document.getElementById("searchBtn").addEventListener("click", function () {
  const doctorId = document.getElementById("doctor-id").value.trim().toLowerCase();
  const patientId = document.getElementById("patient-id").value.trim();
  const surgeryDate = document.getElementById("surgery-date").value;

  if (!doctorId) {
    alert("Please enter doctor's ID to search");
    return; 
  }

  fetch("/getSurgeries")
    .then(response => response.json())
    .then(data => {
      const tbody = document.getElementById("results-body");
      tbody.innerHTML = "";

      const filtered = data.filter(item => {
        const itemDoctorId = item.d_id.trim().toLowerCase();
        const itemPatientId = String(item.P_id).trim();
        const itemSurgeryDate = item.formatted_SurgeryDate; 

        console.log("Comparing:", {  
          searchDoctor: doctorId,
          itemDoctor: itemDoctorId,
          searchPatient: patientId,
          itemPatient: itemPatientId,
          searchDate: surgeryDate,
          itemDate: itemSurgeryDate
        });

        return (
          itemDoctorId === doctorId &&
          (!patientId || itemPatientId === patientId) &&
          (!surgeryDate || itemSurgeryDate === surgeryDate)
        );
      });

      if (filtered.length === 0) {
        tbody.innerHTML = "<tr><td colspan='10'>No records found</td></tr>";
        return;
      }

      filtered.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${item.P_name}</td>
          <td>${item.P_id}</td>
          <td>${item.formatted_SurgeryDate}</td>  
          <td>${item.Surgery_Type}</td>
          <td>${item.surgery_Duration}</td>
          <td>${item.surgery_room}</td>
          <td>${item.d_name}</td>
          <td>${item.d_id}</td>
          <td>${item.anesthesia}</td>
          <td>${item.note}</td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch(error => {
      console.error("Error fetching data:", error);
      alert("Failed to fetch surgery records.");
    });
});

document.getElementById("clearBtn").addEventListener("click", function () {
  document.getElementById("doctor-id").value = "";
  document.getElementById("patient-id").value = "";
  document.getElementById("surgery-date").value = "";
  document.getElementById("results-body").innerHTML = "";
});