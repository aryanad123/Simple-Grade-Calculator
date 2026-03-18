// 1. Input Collection
// Using Number() to ensure the input is treated as a digit, not text
let subject1 = Number(prompt("Enter marks for Subject 1:"));
let subject2 = Number(prompt("Enter marks for Subject 2:"));
let subject3 = Number(prompt("Enter marks for Subject 3:"));
let subject4 = Number(prompt("Enter marks for Subject 4:"));
let subject5 = Number(prompt("Enter marks for Subject 5:"));

// 2. Total Calculation
let totalMarks = subject1 + subject2 + subject3 + subject4 + subject5;

// 3. Average Calculation
let average = totalMarks / 5;

// 4. Grade Calculation using if-else logic
let grade;

if (average >= 90) {
    grade = "A+";
} else if (average >= 80) {
    grade = "A";
} else if (average >= 70) {
    grade = "B";
} else if (average >= 60) {
    grade = "C";    
} else if (average >= 50) {
    grade = "D";
} else {
    grade = "F";
}

// 5. Displaying Results
alert(
    "--- Results ---\n" +
    "Total Marks: " + totalMarks + "\n" +
    "Average Score: " + average.toFixed(2) + "\n" + 
    "Final Grade: " + grade
);