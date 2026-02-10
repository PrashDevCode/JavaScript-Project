let memory = 0; 
function appendToDisplay(value) {
    if (value === '.' && document.getElementById('display').value.includes('.')) {
        return;
    }
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = '';
}

function clearEntry() {
    document.getElementById("display").value = document.getElementById("display").value.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    } catch (error) {
        document.getElementById("display").value = 'Error';
    }
}

function calculateSquareRoot() {
    let value = parseFloat(document.getElementById("display").value);
    document.getElementById("display").value = Math.sqrt(value);
}

function calculateExponent() {
    let value = parseFloat(document.getElementById("display").value);
    document.getElementById("display").value = Math.pow(value, 2);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    document.querySelector('.calculator').classList.toggle('dark-mode');
    document.getElementById('display').classList.toggle('dark-mode');
    let buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.classList.toggle('dark-mode');
    });
    let footer = document.querySelector('footer');
    footer.classList.toggle('dark-mode');
}

