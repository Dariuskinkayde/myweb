//calculator functionality

const display = document.getElementById('display');

function appendDisplay(input) {
    display.value += input;

}

function clearDisplay() {
    display.value = '';
}
function calculate() {
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = 'Error';
    }
    
}
/*
body{
    margin: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    min-height: 100vh;
    background-color: hsl(210, 50%, 30%);
}*/