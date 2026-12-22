function submitInfo() { 
    alert("Information submitted!"); 
}
function validateInfo() { 
    let name = document.querySelector('input[placeholder="yourname"]').value;
    let age = document.querySelector('input[placeholder="yourage"]').value;
    let job = document.querySelector('input[placeholder="yourjob"]').value;
    
    if (name === "" || age === "" || job === "") { 
        alert("Please fill in all information!"); 
    } else { 
        alert("All information is valid!"); 
    } 
}
function showAlert() { 
    alert("Welcome to My Website!"); 
}
function darkMode() { 
    document.body.classList.toggle("dark-mode"); 
}