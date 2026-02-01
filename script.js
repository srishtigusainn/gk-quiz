const message = document.getElementById("message");
const wrongAudio = document.getElementById("wrongAudio");
const clapAudio = document.getElementById("clapAudio");
const modiImg = document.getElementById("modiImg");

// WRONG ANSWER
function wrongAnswer() {
  clapAudio.pause();
  clapAudio.currentTime = 0;

  modiImg.src = "modi-funny.png";
  wrongAudio.play();

  message.style.color = "#ff5252";
  message.innerText = "Oops! That is the Prime Minister 😄";
}

// CORRECT ANSWER
function correctAnswer() {
  wrongAudio.pause();
  wrongAudio.currentTime = 0;

  clapAudio.play();
  message.style.color = "#4caf50";
  message.innerText = "👏👏 Correct! Well done! 👏👏";

  setTimeout(() => {
    message.innerText = "🌟 Best of luck for your exam! 📚✨";
  }, 4000);
}
