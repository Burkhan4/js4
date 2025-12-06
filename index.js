// While20

let num20 = 507341;
let hasTwo = false;

while (num20 > 0) {
    if (num20 % 10 === 2) {
        hasTwo = true;
        break;
    }
    num20 = Math.floor(num20 / 10);
}

console.log("While20:", hasTwo ? "Ha, 2 bor" : "Yo‘q, 2 yo‘q");

// done

// While21

let num21 = 507341;
let hasOdd = false;

while (num21 > 0) {
    if ((num21 % 10) % 2 === 1) {
        hasOdd = true;
        break;
    }
    num21 = Math.floor(num21 / 10);
}

console.log("While21:", hasOdd ? "Ha, toq raqam bor" : "Yo‘q, toq raqam yo‘q");

// done

// While22

let n22 = 29;
let isPrime = true;
let i = 2;

while (i < n22) {
    if (n22 % i === 0) {
        isPrime = false;
        break;
    }
    i++;
}

console.log("While22:", isPrime ? "Tub" : "Tub emas");

// done

// While23

let a23 = 48;
let b23 = 18;

while (a23 !== b23) {
    if (a23 > b23) a23 -= b23;
    else b23 -= a23;
}

console.log("While23: EKUB =", a23);

// done

// While24

let n24 = 34;
let f1 = 1, f2 = 1;
let found = false;

while (f2 <= n24) {
    if (f2 === n24) {
        found = true;
        break;
    }
    let next = f1 + f2;
    f1 = f2;
    f2 = next;
}

console.log("While24:", found ? "Ha, Fibonacci soni" : "Yo‘q, Fibonacci emas");

// done

// While25

let n25 = 40;
let f25_1 = 1, f25_2 = 1;

while (f25_2 <= n25) {
    let next = f25_1 + f25_2;
    f25_1 = f25_2;
    f25_2 = next;
}

console.log("While25: Birinchi katta Fibonacci =", f25_2);

// done

// While26

let n26 = 21;
let f26_1 = 1, f26_2 = 1;

while (f26_2 <= n26) {
    let next = f26_1 + f26_2;
    f26_1 = f26_2;
    f26_2 = next;
}

console.log("While26: Oldingi =", f26_1, "Keyingi =", f26_2);

// done

// While27

let n27 = 34;
let f27_1 = 1, f27_2 = 1;
let k27 = 2;
let index = 0;

if (n27 === 1) index = 1;

while (f27_2 < n27) {
    let next = f27_1 + f27_2;
    f27_1 = f27_2;
    f27_2 = next;
    k27++;
}

if (f27_2 === n27) index = k27;

console.log("While27:", index > 0 ? "Tartib raqami: " + index : "Fibonacci emas");

// done

// While28

let e28 = 0.001;
let a_prev = 2;
let k28 = 2;

let a_now = 2 + 1 / a_prev;

while (Math.abs(a_now - a_prev) >= e28) {
    a_prev = a_now;
    a_now = 2 + 1 / a_prev;
    k28++;
}

console.log("While28: k =", k28, "ak =", a_now, "ak-1 =", a_prev);

// done

// While29

let e29 = 0.001;
let a1 = 1;
let a2 = 2;
let k29 = 3;

let a29 = (a1 + 2 * a2) / 3;

while (Math.abs(a29 - a2) >= e29) {
    a1 = a2;
    a2 = a29;
    a29 = (a1 + 2 * a2) / 3;
    k29++;
}

console.log("While29: k =", k29, "ak =", a29, "ak-1 =", a2);

// done

// While30

let A30 = 20;
let B30 = 14;
let C30 = 4;

let countW = 0;
let tempA = A30;

while (tempA >= C30) {
    tempA -= C30;
    countW++;
}

let countH = 0;
let tempB = B30;

while (tempB >= C30) {
    tempB -= C30;
    countH++;
}

let result30 = 0;
let i30 = 0;

while (i30 < countW) {
    let j30 = 0;
    while (j30 < countH) {
        result30++;
        j30++;
    }
    i30++;
}

console.log("While30:", result30, "ta kvadrat sig‘adi");

// done
