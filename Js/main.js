let btn = document.querySelector(".up")

window.onscroll = function () {
  if (window.scrollY >= 400) {
    btn.style.display = "block"
  } else {
    btn.style.display = "none"
  }
}
btn.onclick = function () {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: "smooth"
  })
}
console.log("jsc")