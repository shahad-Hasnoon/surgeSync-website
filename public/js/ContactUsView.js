
document.getElementById("searchBtn").addEventListener("click", function () {
    const firstName = document.getElementById("first-name").value.trim().toLowerCase();
    const lastName = document.getElementById("last-name").value.trim().toLowerCase();
  
    fetch("/getContacts")
      .then(response => response.json())
      .then(data => {
        const tbody = document.getElementById("results-body");
        tbody.innerHTML = "";
  
        const filtered = data.filter(item => {
          const itemFirstName = item.firstName.trim().toLowerCase();
          const itemLastName = item.lastName.trim().toLowerCase();
  
          console.log("Comparing:", {
            searchFirst: firstName,
            itemFirst: itemFirstName,
            searchLast: lastName,
            itemLast: itemLastName
          });
  
          return (
            (!firstName || itemFirstName.includes(firstName)) &&
            (!lastName || itemLastName.includes(lastName))
          );
        });
  
        if (filtered.length === 0) {
          tbody.innerHTML = "<tr><td colspan='8'>No records found</td></tr>";
          return;
        }
  
        filtered.forEach(item => {
          const row = document.createElement("tr");
          row.innerHTML = `
            <td>${item.firstName}</td>
            <td>${item.lastName}</td>
            <td>${item.gender}</td>
            <td>${item.mobile}</td>
            <td>${item.dob}</td>
            <td>${item.email}</td>
            <td>${item.language}</td>
            <td>${item.message}</td>
          `;
          tbody.appendChild(row);
        });
      })
      .catch(error => {
        console.error("Error fetching contacts:", error);
        alert("Failed to fetch contact records.");
      });
  });
  
 
  document.getElementById("clearBtn").addEventListener("click", function () {
    document.getElementById("first-name").value = "";
    document.getElementById("last-name").value = "";
    document.getElementById("results-body").innerHTML = "";
  });
  