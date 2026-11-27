
function calculateLoan() {

    // Get user inputs
    let carPrice = parseFloat(document.getElementById("carPrice").value);
    let downPayment = parseFloat(document.getElementById("downPayment").value);
    let interestRate = parseFloat(document.getElementById("interestRate").value);
    let loanPeriod = parseInt(document.getElementById("loanPeriod").value);

    // Validate inputs
    if (isNaN(carPrice) || isNaN(downPayment) ||
        isNaN(interestRate) || isNaN(loanPeriod)) {
        alert("Please fill in all fields!");
        return;
    }

    if (carPrice <= 0 || downPayment < 0 ||
        interestRate < 0 || downPayment >= carPrice) {
        alert("Please enter valid loan details!");
        return;
    }

    // Calculate loan details
    let loanAmount = carPrice - downPayment;
    let totalInterest = loanAmount * (interestRate / 100) * loanPeriod;
    let totalPayment = loanAmount + totalInterest;
    let monthlyPayment = totalPayment / (loanPeriod * 12);

    // Display results
    document.getElementById("loanAmount").innerHTML =
        "Loan Amount: RM " + loanAmount.toFixed(2);

    document.getElementById("totalInterest").innerHTML =
        "Total Interest: RM " + totalInterest.toFixed(2);

    document.getElementById("monthlyPayment").innerHTML =
        "Monthly Instalment: RM " + monthlyPayment.toFixed(2);
}

function resetCalculator() {

    document.getElementById("carPrice").value = "";
    document.getElementById("downPayment").value = "";
    document.getElementById("interestRate").value = "";
    document.getElementById("loanPeriod").value = "";

    document.getElementById("loanAmount").innerHTML =
        "Loan Amount: RM 0.00";

    document.getElementById("totalInterest").innerHTML =
        "Total Interest: RM 0.00";

    document.getElementById("monthlyPayment").innerHTML =
        "Monthly Instalment: RM 0.00";
}
