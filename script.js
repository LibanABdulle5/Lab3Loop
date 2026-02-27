console.log("---- IF ELSE EXAMPLE ----");

let number = -5;

if (number > 0) {
    console.log("The number is positive.");
} else if (number < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}

console.log("---- SWITCH EXAMPLE ----");

let day = 3;

switch (day) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day number.");
}

console.log("---- FOR LOOP ----");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

console.log("---- WHILE LOOP ----");

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

console.log("---- DO WHILE LOOP ----");

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);

console.log("---- BREAK EXAMPLE ----");

for (let k = 1; k <= 5; k++) {
    if (k === 3) {
        break;
    }
    console.log(k);
}

console.log("---- CONTINUE EXAMPLE ----");

for (let k = 1; k <= 5; k++) {
    if (k === 3) {
        continue;
    }
    console.log(k);
}

console.log("---- SCOPE EXAMPLE ----");

let globalVar = "I'm global!";

function scopeExample() {
    let localVar = "I'm local!";
    console.log(globalVar);
    console.log(localVar);
}

scopeExample();

console.log(globalVar);