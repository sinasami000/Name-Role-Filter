let searchbtn = document.querySelector("button");
let articles = document.querySelectorAll("article");
let userNames = document.querySelectorAll("h3");
let roles = document.querySelectorAll(".role");
let input = document.querySelector("input");

window.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchbtn.click();
  }
});
let inputValue;
input.addEventListener("input", () => {
  inputValue = input.value.trim().toLocaleLowerCase();
});
searchbtn.addEventListener("click", () => {
  for(let a = 0;a<userNames.length;a++){
    let name = userNames[a].textContent.trim().toLowerCase();
    let role = roles[a].textContent.trim().toLowerCase();
    if(name.includes(inputValue) || role.includes(inputValue)){
      userNames[a].parentElement.style.display = "flex";
    }else if(inputValue === undefined){
      userNames[a].parentElement.style.display = "flex";
    }else{
      userNames[a].parentElement.style.display = "none";
    }
  }  
});
