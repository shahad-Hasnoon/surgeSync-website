const form=document.querySelector("#form");
const resetBtn = document.getElementById("resetBtn");
const msg=document.querySelector("#msg");

form.addEventListener("submit",function(e){
    e.preventDefault();
    let messages=[];
    messages = filled("p-name" ,messages,"patient name is missing");
    messages = nameFormat("p-name" ,messages,"patient name format is wrong");
    messages = filled("p-id" ,messages,"patient id is missing");
    messages= idFormat("p-id",messages,"patient id format is wrong ");
    messages = filled("Surgery-type" ,messages,"Surgery-type  is missing");
    messages = filled("surgery-Duration" ,messages,"surgery-Duration  is missing");
    messages =surgDurationFormat("surgery-Duration",messages,"surgery-Duration format is wrong");
    messages = filled("Surgery-room" ,messages,"Surgery-room  is missing");
    messages = filled("d-name" ,messages," doctor name is missing");
    messages= nameFormat("d-name" ,messages,"doctor name format  is wrong");
    messages = filled("d-id" ,messages,"doctor id is missing");
    messages= idFormat("d-id",messages,"doctor id format is wrong ");

const anesthesia=document.querySelector(".anesthesia").value;
if (anesthesia==""){
    messages.push("Anesthesia type is missing");
}
if(messages.length > 0){
    msg.innerHTML = `
      <div class="border border-danger rounded p-3 bg-white text-danger">
        <h6><i class="fas fa-exclamation-circle me-2"></i> Found ${messages.length} issue(s):</h6>
        <ul class="mb-0 ps-3">
          ${messages.map(m => `<li><i class="fas fa-times-circle text-danger me-1"></i> ${m}</li>`).join("")}
        </ul>
      </div>
    `;
}
else{
    msg.innerHTML = `
      <div class="border border-success rounded p-3 bg-white text-success">
        <i class="fas fa-check-circle me-2"></i> Your message has been sent successfully!
      </div>
    `;
}


})
resetBtn.addEventListener("click", function (e) {
    e.preventDefault();  
        form.reset();
        msg.textContent = ""; 
    
});

function filled(selector ,messages,msg){
    const element=document.getElementsByName(selector)[0].value.trim();
    if(element.length < 1){
        messages.push(msg);
    }
    return messages;
}

function nameFormat(selector,messages,msg){
    const element=document.getElementsByName(selector)[0].value.trim();
    if(!element.match("[A-Za-z]+$")){
        messages.push(msg);
    }
    return messages;
}
function idFormat(selector,messages ,msg){
    const element=document.getElementsByName(selector)[0].value.trim();
    if(!element.match("[0-9]{9}")){
        messages.push(msg);
    }
    return messages;
    }
function surgDurationFormat(selector,messages ,msg){
    const element=document.getElementsByName(selector)[0].value.trim();
    if(!element.match(/^\d{2,4}$/)){
        messages.push(msg);
    }

    return messages;
    }