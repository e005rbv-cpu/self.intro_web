const messageText = document.getElementById("message-text");
const messageImage=document.getElementById("message-image");
const changeMessageButton = document.getElementById("change-message-button");
changeMessageButton.addEventListener("click", function () {
  messageText.textContent = "こんにちは。山口大学国際総合科学部3年の石田愛莉紗です。"
     
           
           
           
      
});
changeMessageButton.addEventListener("click", function () {
    messageText.textContent = "こんにちは。山口大学国際総合科学部3年の石田愛莉紗です。生年月日:2005年7月10日血液型:AB型出身：大分県";
    messageImage.style.display = "block";
});

const countValue = document.getElementById("count-value");
const countUpButton = document.getElementById("count-up-button");
const countResetButton = document.getElementById("count-reset-button");

let count = 0;

function showCount() {
  countValue.textContent = count;
}

countUpButton.addEventListener("click", function () {
  if(count<10){
    count = count + 1;
    showCount();
  }
});

countResetButton.addEventListener("click", function () {
  count = 0;
  showCount();
});

const profileForm = document.getElementById("profile-form");
const nameInput = document.getElementById("name-input");
const moodSelect = document.getElementById("mood-select");
const profileOutput = document.getElementById("profile-output");

profileForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value;
  const mood = moodSelect.value;

  if (name === "") {
    profileOutput.textContent = "名前を入力してください。";
  } else {
    profileOutput.textContent = name + "!「" + mood + "」";
  }
});

const weatherOutput = document.getElementById("weather-output");
const url = "https://api.open-meteo.com/v1/forecast?latitude=34.1859&longitude=131.4714&models=jma_seamless&current=temperature_2m";
// const url = "https://api.openmeteo.com/v1/forecast?latitude=34.1859&longitude=131.4714&current=temprature_2m";
fetch(url)
.then(response => response.json())
.then(data => {
  console.log(data.current.temperature_2m)
const temp = data.current.temperature_2m;
weatherOutput.textContent = "現在の気温: " + temp + "℃";
});