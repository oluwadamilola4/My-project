function copyResult(id){

const element = document.getElementById(id);

navigator.clipboard.writeText(element.value);

alert("Copied to clipboard");

}