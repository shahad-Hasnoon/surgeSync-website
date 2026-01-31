document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const data = {
    firstName: document.getElementById("firstName").value.trim(),
    lastName:  document.getElementById("lastName").value.trim(),
    gender:    document.getElementById("gender").value,
    mobile:    document.getElementById("mobile").value.trim(),
    dob:       document.getElementById("dob").value,
    email:     document.getElementById("email").value.trim(),
    language:  document.getElementById("language").value,
    message:   document.getElementById("message").value.trim()
  };

  let errors = [];

  if (!/^[A-Za-z]{2,20}$/.test(data.firstName)) {
    errors.push("First name must contain only English letters (2-20 characters).");
  }

  if (!/^[A-Za-z]{2,20}$/.test(data.lastName)) {
    errors.push("Last name must contain only English letters (2-20 characters).");
  }

  if (!data.gender) {
    errors.push("Please select your gender.");
  }

  if (!/^\d{9}$/.test(data.mobile)) {
    errors.push("Mobile number must be exactly 9 digits.");
  }

  if (!data.dob) {
    errors.push("Date of birth is required.");
  }

  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.email)) {
    errors.push("Invalid email address.");
  }

  if (!data.language) {
    errors.push("Please select your preferred language.");
  }

  if (data.message.length < 10 || data.message.length > 300) {
    errors.push("Message must be between 10 and 300 characters.");
  }

  if (errors.length > 0) {
    console.log("Validation Errors:", errors);
    return;
  }

  fetch("/insertContact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(response => {
      if (response.ok) {
        alert("Data inserted successfully!");
        document.getElementById("contactForm").reset();
      } else {
        console.log("Failed to insert data!");
      }
    })
    .catch(error => {
      console.error("Error while sending data:", error);
    });
});
