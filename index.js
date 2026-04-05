// Question 1 - Reverse a String
function reverseString() {
    var input = document.getElementById("stringInput").value;

    if (input == "") {
        document.getElementById("reverseResult").innerText = "Please enter a string.";
        return;
    }

    var reversed = "";
    for (var i = input.length - 1; i >= 0; i--) {
        reversed = reversed + input[i];
    }

    document.getElementById("reverseResult").innerText = "Reversed: " + reversed;
}


// Question 2 - Palindrome Checker
function checkPalindrome() {
    var input = document.getElementById("numInput").value;

    if (input == "") {
        document.getElementById("palindromeResult").innerText = "Please enter a number.";
        return;
    }

    var reversed = "";
    for (var i = input.length - 1; i >= 0; i--) {
        reversed = reversed + input[i];
    }

    if (input == reversed) {
        document.getElementById("palindromeResult").innerText = input + " is a palindrome!";
    } else {
        document.getElementById("palindromeResult").innerText = input + " is NOT a palindrome.";
    }
}


// Question 3 - Tip Calculator
function calculateTip() {
    var subtotal = document.getElementById("subtotal").value;
    var tipPercent = document.getElementById("tipPercent").value;

    if (subtotal == "" || tipPercent == "") {
        document.getElementById("tipResult").innerText = "Please fill in both fields.";
        return;
    }

    subtotal = parseFloat(subtotal);
    tipPercent = parseFloat(tipPercent);

    var tipAmount = (subtotal * tipPercent) / 100;
    var total = subtotal + tipAmount;

    document.getElementById("tipResult").innerText = "Tip: $" + tipAmount.toFixed(2) + " | Total: $" + total.toFixed(2);
}
