document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("button");
  const display = document.getElementById("display");
  let currentInput = "";
  let previousInput = "";
  let operator = "";

//   let sound = new Audio(
//     "MyPractice/assets/music/mixkit-metal-button-push-1830.wav"
//   );


  buttons.forEach((button) => {
    button.addEventListener("click", handleButtonClick);
  });

  function handleButtonClick(e) {
    // console.log("function called");
    const buttonValue = e.target.textContent;

    if (!isNaN(buttonValue) || buttonValue === ".") {
      currentInput = currentInput + buttonValue;
    } else if (buttonValue === "C") {
      clearCalculator();
    } else if (buttonValue === "=") {
      performCalculation();
    } else {
      handleOperator(buttonValue);
    }
    updateDisplay();
  }

  function handleOperator(op) {
    if (operator && currentInput) {
      performCalculation();
      previousInput = currentInput;
      currentInput = "";
    } else {
      previousInput = currentInput || "0";
      currentInput = "";
    }
    operator = op;
  }

  function performCalculation() {
    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(currentInput);
    if (!isNaN(num1) && !isNaN(num2)) {
      switch (operator) {
        case "+":
          currentInput = (num1 + num2).toString();
          break;
        case "-":
          currentInput = (num1 - num2).toString();
          break;
        case "*":
          currentInput = (num1 * num2).toString();
          break;
        case "/":
          currentInput = (num1 / num2).toString();
          break;
        default:
          break;
      }
    }
    operator = "";
  }

  function clearCalculator() {
    currentInput = "";
    previousInput = "";
    operator = "";
  }

  function updateDisplay() {
    display.textContent = currentInput || "0";
    display.scrollTop = display.scrollHeight;
    display.style.height = "auto";
    display.style.height = display.scrollHeight + "px";
  }
});

// let num1 = document.querySelector(".num1");
// let num2 = document.querySelector(".num2");
// let num3 = document.querySelector(".num3");
// let num4 = document.querySelector(".num4");
// let num5 = document.querySelector(".num5");
// let num6 = document.querySelector(".num6");
// let num7 = document.querySelector(".num7");
// let num8 = document.querySelector(".num8");
// let num9 = document.querySelector(".num9");
// let num0 = document.querySelector(".num0");
// let plus = document.querySelector(".plus");
// let mul = document.querySelector(".mul");
// let divide = document.querySelector(".divide");
// let minus = document.querySelector(".minus");
// // alert(num1);

// num1.addEventListener("click",function(){
//     document.querySelector("input").value = num1.innerText;
// })

// num2.addEventListener("click",function(){
//     document.querySelector("input").value = num2.innerText;
// })
// num3.addEventListener("click",function(){
//     document.querySelector("input").value = num3.innerText;
// })
// num4.addEventListener("click",function(){
//     document.querySelector("input").value = num4.innerText;
// })

// num5.addEventListener("click",function(){
//     document.querySelector("input").value = num5.innerText;
// })

// num6.addEventListener("click",function(){
//     document.querySelector("input").value = num6.innerText;
// })

// num7.addEventListener("click",function(){
//     document.querySelector("input").value = num7.innerText;
// })
// num8.addEventListener("click",function(){
//     document.querySelector("input").value = num8.innerText;
// })
// num9.addEventListener("click",function(){
//     document.querySelector("input").value = num9.innerText;
// })
// num0.addEventListener("click",function(){
//     document.querySelector("input").value = num0.innerText;
// })

// divide.addEventListener("click",function(){
//     document.querySelector("input").value = divide.innerText;
// })

// mul.addEventListener("click",function(){
//     document.querySelector("input").value = mul.innerText;
// })
// minus.addEventListener("click",function(){
//     document.querySelector("input").value = minus.innerText;
// })

// plus.addEventListener("click",function(){
//     document.querySelector("input").value = plus.innerText;
// })
