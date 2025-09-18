const menuBtn = document.getElementById("open-btn");
const closeBtn = document.getElementById("close-btn");
const menu = document.querySelector(".menu");

function toggleMenu(isOpen) {
  try {
    if (isOpen) {
      menuBtn.style.display = "none";
      closeBtn.style.display = "block";
      menu.style.display = "block";
    } else {
      menuBtn.style.display = "block";
      closeBtn.style.display = "none";
      menu.style.display = "none";
    }
  } catch (error) {
    console.log(error);
  }
}

// Event listeners
menuBtn.addEventListener("click", () => toggleMenu(true));
closeBtn.addEventListener("click", () => toggleMenu(false));