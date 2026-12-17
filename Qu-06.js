for (let i = 1; i <= 10; i++) {

    let marks = Math.floor(Math.random() * 101);

    if (marks >= 75) {
        console.log("Student " + i + " - " + marks + "Distinction");
    }
    else if (marks >= 50) {
        console.log("Student " + i + " - " + marks + "Pass");
    }
    else {
        console.log("Student " + i + " - " + marks + "Fail");
    }

}