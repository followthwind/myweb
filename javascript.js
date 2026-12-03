const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// const email = emailInput.value;
// const password = passwordInput.value;

const button = document.getElementById("submit-btn");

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
