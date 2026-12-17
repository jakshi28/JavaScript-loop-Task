let count = 0;

for (let i = 1; i <= 200; i++) {

    if (i % 7 == 0) {

        console.log(i);

        count++;

    }

}

console.log("Total Numbers Divisible by 7: " + count);