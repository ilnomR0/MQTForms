let documents = document.getElementById("documents");

if(!window.localStorage.getItem("loggedIn")){
    console.log("cannot log in");
    let error = document.createElement("h3");
    error.setAttribute("id", "error");
    error.textContent = "It appears you are not logged in. Please log in to use this service";

    let loginBtn = document.createElement("button");
    loginBtn.setAttribute("id", "googleLogin");
    loginBtn.textContent = "please log in to proceed";
    loginBtn.onclick = login;
    error.appendChild(loginBtn);
    documents.appendChild(error);
}

function login(){
    
}