
document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    let error = document.getElementById("error");

    if(name === "" || email === ""){

        error.innerText = "Please fill all fields";

    }
    else if(!email.includes("@")){

        error.innerText = "Enter valid email";

    }
    else{

        error.innerText = "Form Submitted Successfully";

    }

});


function addTask(){

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value;

    if(task === ""){
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button onclick="this.parentElement.remove()">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

}