const typing = document.querySelector(".typing");
const words = ["Front-End Developer", "Web Designer", "Freelancer"];
let i = 0, j = 0, currentWord = "", isDeleting = false;

function type() {
  currentWord = words[i];
  typing.textContent = isDeleting 
    ? currentWord.substring(0, j--) 
    : currentWord.substring(0, j++);

  if (!isDeleting && j === currentWord.length) {
    isDeleting = true;
    setTimeout(type, 1000);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
    setTimeout(type, 200);
  } else {
    setTimeout(type, isDeleting ? 50 : 100);
  }
}
type();
