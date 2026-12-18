//grade.js - grade for a score from 0 to 100

const score = 100;
let grade;
if (score >= 91) {
  grade = "A";
} else if (score >= 81 && score <= 90) {
  grade = "B";
} else if (score <= 80 && score >= 71) {
  grade = "C";
} else if (score <= 70 && score >= 51) {
  grade = "D";
} else {
  grade = "E";
}

console.log("Score :", score, "Grade :", grade);

let result = score >= 51 ? "passed" : "not passed";
console.log(result);

switch (grade) {
  case "A":
    console.log("A");
    break;
  case "B":
    console.log("B");
    break;
  case "C":
    console.log("C");
    break;
  case "D":
    console.log("D");
    break;
  default:
    console.log("E");
}
console.log(grade);
