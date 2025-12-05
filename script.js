/* --- theme toggle & persistence --- */
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const modeToggle = document.getElementById("dark-mode-toggle");

/* apply theme */
function applyTheme(theme){
  if(theme === "dark"){
    document.documentElement.classList.add("dark");
    modeToggle.textContent = "☀️"; // sun to turn back to light
  } else {
    document.documentElement.classList.remove("dark");
    modeToggle.textContent = "🌙"; // moon to switch to dark
  }
  localStorage.setItem("theme", theme);
}

/* load saved theme or OS preference */
(function initTheme(){
  const saved = localStorage.getItem("theme");
  if(saved){
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
})();
inputBox.addEventListener('keydown',function(e){
    if(e.key ==='Enter'){
        AddTask();
    }
});

/* toggle button click */
modeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.contains("dark");
  applyTheme(isDark ? "light" : "dark");
});

/* --- todo app logic (your existing code) --- */
function AddTask(){
  if(inputBox.value == ''){
      alert("you have to write something !");
  }
  else{
      let li = document.createElement("li");
      li.innerHTML = inputBox.value;
      listContainer.appendChild(li);
      let span = document.createElement("span");
      span.innerHTML = "\u00d7";
      li.appendChild(span);
  }
  inputBox.value ="";
  saveData()
}

listContainer.addEventListener("click",function(e){
  if(e.target.tagName ==="LI"){
      e.target.classList.toggle("checked");
      saveData()
  }
  else if(e.target.tagName === "SPAN"){
      e.target.parentElement.remove();
      saveData()
  }
},false);

function saveData(){
  localStorage.setItem("data",listContainer.innerHTML);
}
function ShowTask(){
  listContainer.innerHTML= localStorage.getItem("data");
}
/* load tasks */
ShowTask();
