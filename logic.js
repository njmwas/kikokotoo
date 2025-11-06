export let arithmetic = [];
const ops = ["(", "/", "*", "%", "+", "-", ")"]

function isOp(fig) {
    return ops.includes(fig);
}

export function display(digit) {
    // const digit = evt.target.innerText;
    const lastItem = arithmetic.at(-1);

    if (isOp(lastItem) && isOp(digit) && (lastItem != ")" || lastItem != ")")) {
        arithmetic[arithmetic.length - 1] = digit;
    }
    /* else if (isOp(lastItem) && digit !== ".") {
        return 0;
    } */
    else if (digit != "." && (!lastItem || isOp(lastItem) || (!isOp(lastItem) && isOp(digit)))) {
        arithmetic.push(digit)
    }
    else {
        arithmetic[arithmetic.length - 1] += digit;
    }

    return arithmetic.join("");
}

const calcFunc = {
    "%": (digit) => digit / 100,
    "/": (...digits) => digits.reduce((a, b, i) => i == 0 ? a : a / b, digits[0]),
    "*": (...digits) => digits.reduce((a, b, i) => i == 0 ? a : a * b, digits[0]),
    "+": (...digits) => digits.reduce((a, b, i) => i == 0 ? a : a + b, digits[0]),
    "-": (...digits) => digits.reduce((a, b, i) => i == 0 ? a : a - b, digits[0]),
}

export function calculate(arithmetic_arr) {
    console.log(arithmetic_arr)
    arithmetic = ["(", ...Object.keys(calcFunc)].reduce((a, op) => {
        let i = a.indexOf(op);
        if (op === "(" && i !== -1) {
            const prevIsNum = i - 1 > -1 && !isNaN(a[i - 1]);
            const prev = prevIsNum ? a[i - 1] : 1;
            const parenthArith = a.slice(i + 1, a.slice(i).join("").indexOf(")") + i);
            const sol = Number(prev) * calculate(parenthArith);
            a.splice(prevIsNum ? i - 1 : i, parenthArith.length, sol);
            return a;
        }

        while (i !== -1) {
            const n1 = Number(a[i - 1]);
            const n2 = Number(a[i + 1]);
            const sol = calcFunc[op](n1, n2);
            console.log("s", n1, n2, sol);
            a.splice(i - 1, 3, sol);
            i = a.indexOf(op);
        }

        return a;

    }, arithmetic_arr ?? arithmetic);
    
    return arithmetic[0];
}

export function clear() {
    arithmetic = [];
    return 0;
}