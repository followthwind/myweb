const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// const email = emailInput.value;
// const password = passwordInput.value;

const button = document.getElementById("submit-btn");

// const slot1 = document.getElementById("slot1").getAttribute("value");
// const slot2 = document.getElementById("slot2").getAttribute("value");
// const slot3 = document.getElementById("slot3").getAttribute("value");

function spin() {
  const randomNumber = Math.floor(Math.random() * 3);
  const randomNumber2 = Math.floor(Math.random() * 3);
  const randomNumber3 = Math.floor(Math.random() * 3);
  document.getElementById("slot1").innerHTML = randomNumber;
  document.getElementById("slot2").innerHTML = randomNumber2;
  document.getElementById("slot3").innerHTML = randomNumber3;

  const slot1 = document.getElementById("slot1").innerHTML;
  const slot2 = document.getElementById("slot2").innerHTML;
  const slot3 = document.getElementById("slot3").innerHTML;

  if (slot1 == slot2 && slot1 == slot3) {
    window.alert("YOU WON 1 GAZILION RUPIAH (which is worth 1 dollar)");
  } else {
    window.alert("better luck next time pal");
  }

  // window.alert(e);
}

button.addEventListener("click", () => {
  const email = emailInput.value;
  const password = passwordInput.value;
  if (email === "ojan" && password === "ojan") {
    // console.log("sukses");
    window.alert("WOW");
  } else {
    // console.log("fail");
    window.alert("hah?");
  }
});

// function login() {
//   if (email === "ojan" && pass === "ojan") {
//     console.log("sukses");
//   } else {
//     console.log("fail");
//   }
// }
