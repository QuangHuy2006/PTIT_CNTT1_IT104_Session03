const sum8 = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a + b;
};
const difference8 = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a - b;
};
const product8 = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a * b;
};
const quotient8 = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a / b;
};
const power8 = (a: number | string, b: number | string) => {
  if (typeof a == "string" && typeof b == "string") {
    if (a > "0" && a < "9") {
      a = Number(a);
    }
    if (b > "0" && b < "9") {
      b = Number(b);
    }
  } else if (typeof a == "number" && typeof b == "number") return a ^ b;
};
const sqrt8 = (a: number | string, b: number | string) => {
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
const factorial8 = (a: number | string) => {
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
