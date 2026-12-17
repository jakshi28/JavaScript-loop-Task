for (let i = 1; i <= 10; i++) {

    let amount = Math.floor(Math.random() * 100001);

    console.log("Transaction " + i);
    console.log("Withdrawal Amount: Rs. " + amount);

    if (amount == 0) {
        console.log("Invalid Amount");
    }
    else if (amount <= 50000) {
        console.log("Withdrawal Allowed");
    }
    else {
        console.log("Limit Exceeded");
    }

}