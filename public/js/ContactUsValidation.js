
const form = document.querySelector("#contactForm");
const msg = document.querySelector("#msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let messages = [];

  messages = isFilled("firstName", messages, "First name is missing");
  messages = isFilled("lastName", messages, "Last name is missing");
  messages = isFilled("gender", messages, "Gender is missing");
  messages = isFilled("mobile", messages, "Mobile is missing");
  messages = isFilled("dob", messages, "Date of birth is missing");
  messages = isFilled("email", messages, "Email is missing");
  messages = isFilled("language", messages, "Preferred language is missing");
  messages = isFilled("message", messages, "Message is missing");

  
  messages = isEmail("email", messages, "Email format is wrong");
  messages = isMobile("mobile", messages, "Mobile must be 9 digits only");

 
  if (messages.length > 0) {
    msg.classList.remove("d-none", "alert-success");
    msg.classList.add("alert-danger");
    msg.innerHTML = `
      <h6><i class="fas fa-exclamation-circle me-2"></i> Found ${messages.length} issue(s):</h6>
      <ul class="mb-0 ps-3">
        ${messages.map(m => `<li><i class="fas fa-times-circle text-danger me-1"></i> ${m}</li>`).join("")}
      </ul>
    `;
  } else {
    msg.classList.remove("d-none", "alert-danger");
    msg.classList.add("alert-success");
    msg.innerHTML = `<i class="fas fa-check-circle me-2"></i> Your message has been sent successfully!`;
  }
});

function isFilled(selector, messages, msg) {
  const element = document.getElementsByName(selector)[0].value.trim();
  if (element.length < 1) {
    messages.push(msg);
  }
  return messages;
}

function isEmail(selector, messages, msg) {
  const element = document.getElementsByName(selector)[0].value.trim();
  if (!element.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
    messages.push(msg);
  }
  return messages;
}


function isMobile(selector, messages, msg) {
  const element = document.getElementsByName(selector)[0].value.trim();
  if (!element.match("[0-9]{9}")) {
    messages.push(msg);
  }
  return messages;
}
