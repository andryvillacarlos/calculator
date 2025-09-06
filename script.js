

const displayInput = document.querySelector('.display-js');
const displayAnswer = document.querySelector('.answer-js');
const btnAllClear = document.querySelector('.btn-ac');
const btnClear = document.querySelector('.btn-c');
const btnExponent = document.querySelector('.btn-exponent-js');
const btnPercent = document.querySelector('.btn-percent');
const btn1 = document.querySelector('.btn1-js');
const btn2 = document.querySelector('.btn2-js');
const btn3 = document.querySelector('.btn3-js');
const btn4 = document.querySelector('.btn4-js');
const btn5 = document.querySelector('.btn5-js');
const btn6 = document.querySelector('.btn6-js');
const btn7 = document.querySelector('.btn7-js');
const btn8 = document.querySelector('.btn8-js');
const btn9 = document.querySelector('.btn9-js');
const btn0 = document.querySelector('.btn0-js');
const btnDivide = document.querySelector('.divide-js');
const btnMultiply = document.querySelector('.multiply-js');
const btnSubstract = document.querySelector('.subtract-js');
const btnAdd = document.querySelector('.add-js');
const btnEqual = document.querySelector('.equal-js');
const lbl = document.querySelector('.hehe');
const lala = document.querySelector('.sub-container');
const btnCon = document.querySelector('.btn-con');
const buttonContainer = document.querySelector('.button-container');
const btnAll = document.querySelectorAll('.btn');
const opeCon = document.querySelector('.operator-container');




// Utility variable

let buttonText = '';
let calculateText = '';
let operator = '';
let isClickEqual = false;
let index = -1;
let ifCheked = false;
const model = document.querySelector('.mode-js');

//function area

function setColor(bgColor,textColor){
        lala.style.background = `${bgColor}`;
        buttonContainer.style.background = `${bgColor}`;
        btnAll.forEach(btn => {
            btn.style.background =  `${bgColor}`;
            btn.style.color =  `${textColor}`;
        });
        displayInput.style.color = `${textColor}`;
        btnDivide.style.background = `${bgColor}`;
        btnMultiply.style.background = `${bgColor}`;
        btnSubstract.style.background = `${bgColor}`;
        btnAdd.style.background =  `${bgColor}`;
        btnEqual.style.background = `${bgColor}`;
        opeCon.style.background = `${bgColor}`;
        displayAnswer.style.color = `${textColor}`;
}


function CheckingMode(hehe){
        // Checked if the input has been checked.
        if(hehe.checked){
        // Set to dark mode.
        setColor('#000','#fff'); // Set bg color to black and text color set to white.
        hehe.checked = false;    // Set the flag to false.
        }else {
        setColor('#fff','#000');  //Set bg color to white and text color set to black.
        hehe.checked = true; // Set the flag to true.
        }
}


// Function to handle the next step
function next(hehe) {
    if (isClickEqual) {
            // After pressing "=", handle the next button click
            if (/^\d+$/.test(displayInput.value) || displayInput.value === 'Error') {
                
                    buttonText = hehe;  // If the next button clicked is a number, reset buttonText.
                    calculateText = hehe;  // If the next button clicked is a number, reset calculateText.
                    display();// Display to the page.
            
            } else if (/[\+\-\*\/%]/.test(displayInput.value)) {
                    // If the next button clicked is an operator, concatenate the operator
                    buttonText = displayInput.value;
                    calculateText = displayInput.value;
                    buttonText += hehe;
                    calculateText += hehe;  
            }

            // Reset the flag after handling
            display();
            isClickEqual = false;  // Reset the flag
    }
}


// function nga e sumpay ang ang parameter sa "buttonText".
function getButtonNum(btnText){
    buttonText += btnText;
 }


function sanitizeInput(input) {
    // Remove operators at the beginning and end of the expression
    input = input.replace(/^[+\*/%]+|[+\*/%]+$/g, '');

    // Replace consecutive operators with a single operator, but exempt cases with '-'
    input = input.replace(/([+\*/%]){2,}/g, match => match[0]); // Collapse consecutive +, *, / only

    // Handle consecutive operators involving '-'
    input = input.replace(/([+\*/%])-+/g, '$1-'); // Collapse to a single '-' after valid operator
    
    return input;
}

//Display to the page
function display(){
displayInput.value = buttonText;
}

// Calculate the experession "calculateText"
function calculate(){
// Sanitize first.
calculateText = sanitizeInput(calculateText);
 try{
    // If ang "calculateText" gani is naa cyay expression ani "/0" kay mo throw cya ug error.
    if(calculateText.includes('/0')){
        throw new Error("Divison by zero is not allowed");
    }
    const answer = math.evaluate(calculateText);
    displayAnswer.textContent = answer;
 }catch(error){
    displayAnswer.textContent = 'Error';
    console.error(error.message);
 }
 
}

function change() {
    // Set the isClickEqual flag to true
    isClickEqual = true;
    let hehe = displayAnswer.textContent || ''; // Fallback to an empty string if null or undefined
    displayInput.value = hehe;
    buttonText = hehe;
    
    displayAnswer.textContent = '';
    calculateText = '';
  
}


function clearAll(){
    buttonText = '';
    calculateText = '';
    displayAnswer.textContent = '';
    displayInput.value = displayInput.defaultValue;
}

function clear(){
 const lengthText = buttonText.length - 1;
 let clearLast = buttonText.slice(0,lengthText);
 buttonText = clearLast;
 calculateText = clearLast;
 calculate();
display();
 if(buttonText === ''){
  displayInput.value = displayInput.defaultValue;
  return;
 }

}
// Calculate all the time
calculate();

// Event listener Area
btn1.addEventListener('click',()=>{
  const btnText = btn1.textContent; 
  calculateText += btnText;
  getButtonNum(btnText);
  if(isClickEqual){
    next(btnText);
 }
 display();
 calculate();
});

btn2.addEventListener('click',()=>{
    const btnText = btn2.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
 });

btn3.addEventListener('click',()=>{
    const btnText = btn3.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    if(isClickEqual){
        next(btnText);
    }
     
    display();
    calculate();

});
  
btn4.addEventListener('click',()=>{
    const btnText = btn4.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
    
});
    
btn5.addEventListener('click',()=>{
    const btnText = btn5.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
    
});
      
btn6.addEventListener('click',()=>{
    const btnText = btn6.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
    
});

btn7.addEventListener('click',()=>{
    const btnText = btn7.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
 
});
  
btn8.addEventListener('click',()=>{
    const btnText = btn8.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
   
});
    
btn9.addEventListener('click',()=>{
    const btnText = btn9.textContent;
    calculateText += btnText;

    getButtonNum(btnText);
   
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
    
});
  
btn0.addEventListener('click',()=>{
    const btnText = btn0.textContent;
    calculateText += btnText;
    getButtonNum(btnText);
    display();
    if(isClickEqual){
        next(btnText);
    }
    display();
    calculate();
    
});

btnAdd.addEventListener('click', () => {
   
    const btnText = btnAdd.textContent; // Get the clicked button's text
    calculateText += btnText; // Append to the calculation string

    // Ensure `buttonText` is properly initialized
    if (typeof buttonText === "undefined") {
        buttonText = ""; // Initialize if undefined
    }

    // Append the current button text to `buttonText`
    buttonText += btnText;

    // Check if the current character and the previous one are both operators
    const operators = ["+", "-", "*", "/","%"]; // Define valid operators
    const lastChar = buttonText[buttonText.length - 1]; // Current character
    const secondLastChar = buttonText[buttonText.length - 2]; // Previous character

    if (operators.includes(lastChar) && operators.includes(secondLastChar)) {
        // Remove the last operator to ensure only one operator
        buttonText = buttonText.slice(0, -1);
        console.log("Consecutive operators detected and corrected");
    }

    // Display the updated buttonText
    display();

    // Debugging
    console.log(`ButtonText: ${buttonText}`);
    console.log(`CalculateText: ${calculateText}`);
});



btnMultiply.addEventListener('click',()=>{

    const btnText = btnMultiply.textContent; // Get the clicked button's text
    calculateText += btnText; // Append to the calculation string

    // Ensure `buttonText` is properly initialized
    if (typeof buttonText === "undefined") {
        buttonText = ""; // Initialize if undefined
    }

    // Append the current button text to `buttonText`
    buttonText += btnText;

    // Check if the current character and the previous one are both operators
    const operators = ["+", "-", "*", "/","%"]; // Define valid operators
    const lastChar = buttonText[buttonText.length - 1]; // Current character
    const secondLastChar = buttonText[buttonText.length - 2]; // Previous character

    if (operators.includes(lastChar) && operators.includes(secondLastChar)) {
        // Remove the last operator to ensure only one operator
        buttonText = buttonText.slice(0, -1);
        console.log("Consecutive operators detected and corrected");
    }

    // Display the updated buttonText
    display();

    // Debugging
    console.log(`ButtonText: ${buttonText}`);
    console.log(`CalculateText: ${calculateText}`);
});


btnSubstract.addEventListener('click',()=>{
    let hehe = '';
    const btnText = btnSubstract.textContent; // Get the clicked button's text
    calculateText += btnText; // Append to the calculation string

    // Ensure `buttonText` is properly initialized
    if (typeof buttonText === "undefined") {
        buttonText = ""; // Initialize if undefined
    }

    // Append the current button text to `buttonText`
    buttonText += btnText;
 
    // Check if the current character and the previous one are both operators
    const operators = ["+", "-", "*", "/","%"]; // Define valid operators
    const lastChar = buttonText[buttonText.length - 1]; // Current character
    const secondLastChar = buttonText[buttonText.length - 2]; // Previous character

    if (operators.includes(lastChar) && operators.includes(secondLastChar)) {
        // Remove the last operator to ensure only one operator
        if(lastChar === '-'){
            hehe = lastChar;
         }
        buttonText = buttonText.slice(0, -1);
        console.log("Consecutive operators detected and corrected");
    }

    // Display the updated buttonText
    buttonText+=hehe;
    display();

    // Para debugging
    console.log(`ButtonText: ${buttonText}`);
    console.log(`CalculateText: ${calculateText}`);
});



    
btnDivide.addEventListener('click',()=>{
   
    const btnText = btnDivide.textContent; // Get the clicked button's text
    calculateText += btnText; // Append to the calculation string

    // Ensure `buttonText` is properly initialized
    if (typeof buttonText === "undefined") {
        buttonText = ""; // Initialize if undefined
    }

    // Esumpay and 'btnText' sa 'buttonText'
    buttonText += btnText;

    // Check if the current character and the previous one are both operators
    const operators = ["+", "-", "*", "/","%"]; // Define valid operators
    const lastChar = buttonText[buttonText.length - 1]; // Current character
    const secondLastChar = buttonText[buttonText.length - 2]; // Previous character

    if (operators.includes(lastChar) && operators.includes(secondLastChar)) {
        // Remove the last operator to ensure only one operator
        buttonText = buttonText.slice(0, -1);
        console.log("Consecutive operators detected and corrected");
    }

    // Display the updated buttonText
    display();

    // Para debugging
    console.log(`ButtonText: ${buttonText}`);
    console.log(`CalculateText: ${calculateText}`);
   
});

btnPercent.addEventListener('click',()=>{
    const btnText = btnPercent.textContent; // Get the clicked button's text
    calculateText += btnText; // Append to the calculation string

    // Ensure `buttonText` is properly initialized
    if (typeof buttonText === "undefined") {
        buttonText = ""; // Initialize if undefined
    }

    // Append the current button text to `buttonText`
    buttonText += btnText;

    // Check if the current character and the previous one are both operators
    const operators = ["+", "-", "*", "/","%"]; // Define valid operators
    const lastChar = buttonText[buttonText.length - 1]; // Current character
    const secondLastChar = buttonText[buttonText.length - 2]; // Previous character

    if (operators.includes(lastChar) && operators.includes(secondLastChar)) {
        // Remove the last operator to ensure only one operator
        buttonText = buttonText.slice(0, -1);
        console.log("Consecutive operators detected and corrected");
    }

    // Display the updated buttonText
    display();

    //Para debugging
    console.log(`ButtonText: ${buttonText}`);
    console.log(`CalculateText: ${calculateText}`);
});

btnExponent.addEventListener('click',()=>{
    const btnText = btnExponent.textContent;
    calculateText += btnExponent.textContent;
    getButtonNum(btnText);
    display();
    console.log(`ButtonCalcu:${calculateText}`);
});


btnEqual.addEventListener('click',change);
btnAllClear.addEventListener('click',clearAll);
btnClear.addEventListener('click',clear);
lbl.addEventListener('click',()=>{
    model.checked = !model.checked; 
   CheckingMode(model);
});
  
    
        
      
      
        
  








