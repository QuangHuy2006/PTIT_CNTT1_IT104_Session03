const sum = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a + b;
};
const difference = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a - b;
};
const product = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a * b;
};
const quotient = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a / b;
};
const power = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a ^ b;
};
const sqrt = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number")
    return Math.pow(a, 1 / b);
};
const factorial = (a: number | string) => {
  let temp = 1;
  if (typeof a == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
  } else if (typeof a == "number")
    for (let i = a; i > 0; i--) {
      temp *= i;
    }
    return temp;
};
