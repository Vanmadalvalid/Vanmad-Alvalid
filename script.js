 function calculateGrade() {
    var form = document.getElementById("gradeForm");
    var htmlScore = parseFloat(document.getElementById("HTML").value);// int=> 9, 10000
    var cssScore = parseFloat(document.getElementById("CSS").value); // float=> 9.40, 1000.80
    var jsScore = parseFloat(document.getElementById("JavaScript").value);

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    var avg = (htmlScore + cssScore + jsScore) / 3;
    document.getElementById("score").value = avg.toFixed(2);

    var grade;
    if (avg >= 90) {
        grade = "A";
    } else if (avg >= 80) {
        grade = "B";
    } else if (avg >= 70) {
        grade = "C";
    } else if (avg >= 60) {
        grade = "D";
    } else if (avg >= 50) {
        grade = "E";
    } else {
        grade = "Fail";
    }

    document.getElementById("grade").value = grade;
 }
 
 
 