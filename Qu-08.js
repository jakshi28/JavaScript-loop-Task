for (let i = 1; i <= 10; i++) {

    let units = Math.floor(Math.random() * 101);
    let bill = 0;

    if (units <= 30) {
        bill = units * 10;
    }
    else if (units <= 60) {
        bill = (30 * 10) + ((units - 30) * 15);
    }
    else {
        bill = (30 * 10) + (30 * 15) + ((units - 60) * 20);
    }

    console.log("Customer " + i);
    console.log("Units: " + units);
    console.log("Electricity Bill: Rs. " + bill);

}