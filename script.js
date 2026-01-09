// function calculateGrade() {
//     // Retrieve input values and convert to numbers
//     const math = parseFloat(document.getElementById('math').value) || 0;
//     const science = parseFloat(document.getElementById('science').value) || 0;
//     const english = parseFloat(document.getElementById('english').value) || 0;

//     // Perform calculations
//     const total = math + science + english;
//     const average = (total / 3).toFixed(2);
//     let grade = "";

//     // Assign grade based on thresholds
//     if (average >= 90) grade = "A";
//     else if (average >= 80) grade = "B";
//     else if (average >= 70) grade = "C";
//     else if (average >= 60) grade = "D";
//     else grade = "F";

//     // Update the UI with results
//     document.getElementById('total').innerText = total;
//     document.getElementById('average').innerText = average;
//     document.getElementById('grade').innerText = grade;
// }

function calculateGrade() {
    // Get the value from the input field
    let scoreInput = document.getElementById('score');
    let score = parseFloat(scoreInput.value);
    let resultSpan = document.getElementById('result');
    let grade;

    // Validate the input
    if (isNaN(score) || score < 0 || score > 100) {
        resultSpan.textContent = "Invalid Input";
        resultSpan.style.color = "red";
        return;
    }

    // Determine the grade using conditional statements
    if (score >= 90) {
        grade = 'A';
    } else if (score >= 80) {
        grade = 'B';
    } else if (score >= 70) {
        grade = 'C';
    } else if (score >= 60) {
        grade = 'D';
    } else if (score >= 50) {
        grade = 'E';
    } else {
        grade = 'F';
    }

    // Display the result
    resultSpan.textContent = grade;
    resultSpan.style.color = "green";
}
