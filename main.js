// ToolNova Main JavaScript

document.addEventListener("DOMContentLoaded", function () {

console.log("ToolNova Loaded Successfully");

// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if(menuBtn){
menuBtn.addEventListener("click", function(){
nav.classList.toggle("active");
});
}

// Tool Search
const searchInput = document.getElementById("toolSearch");

if(searchInput){
searchInput.addEventListener("keyup", function(){

let filter = searchInput.value.toLowerCase();
let tools = document.querySelectorAll(".tool-card");

tools.forEach(function(tool){

let text = tool.innerText.toLowerCase();

if(text.includes(filter)){
tool.style.display="block";
}else{
tool.style.display="none";
}

});

});
}

});