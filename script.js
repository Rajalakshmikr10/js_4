function addStudent() {
    var name = document.getElementById("name").value;
    var list = document.getElementById("friendsList");
    var namelist = document.createElement("li");
    namelist.innerText = name;
    list.appendChild(namelist);
}

function removeStudent(){
    var list=document.getElementById("friendsList");
    list.lastElementChild.remove();
}
