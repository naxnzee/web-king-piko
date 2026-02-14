const pages = document.querySelectorAll(".page");
const page1 = document.getElementById("page1");
const lockscreen = document.getElementById("lockscreen");
const overlay = document.querySelector(".open");
const music = document.getElementById("bgm");

function show(id){
  pages.forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function enter(){
  overlay.classList.remove("show");
  music.play();
  show("home");
}

function next(){
  show("story");
}

const btnMasuk = document.getElementById("btnMasuk");

const unlockBtn = document.getElementById("unlockBtn");
const pinInput = document.getElementById("pinInput");

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });
  page.classList.add("active");
}

/* masuk ke lockscreen */
btnMasuk.addEventListener("click", () => {
  showPage(lockscreen);
});

/* cek password */
unlockBtn.addEventListener("click", () => {
  if (pinInput.value === "160208") {
    alert("Password Benar 💖");
  } else {
    pinInput.classList.add("shake");
    setTimeout(() => {
      pinInput.classList.remove("shake");
    }, 300);
  }
});