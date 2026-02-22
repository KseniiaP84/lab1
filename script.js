console.log("ІНСТРУКЦІЯ:");
console.log("triangle(value1, type1, value2, type2)");
console.log("Можливі типи:");
console.log('leg, hypotenuse, adjacent angle, opposite angle, angle');
console.log("Кути вводити у градусах.");
console.log("-----------------------------------");

function toRadians(deg) {
  return deg * Math.PI / 180;
}
function toDegrees(rad) {
  return rad * 180 / Math.PI;
}

function isFiniteNumber(x) {
  return typeof x === "number" && Number.isFinite(x);
}

// стабільне обчислення другого катета за катетом a і гіпотенузою c
function otherLegFromLegAndHyp(a, c) {
  // sqrt(c^2 - a^2) може переповнитись при дуже великих c, тому так:
  // sqrt((c-a)(c+a)) — краще поводиться
  return Math.sqrt((c - a) * (c + a));
}

function triangle(v1, t1, v2, t2) {
  const types = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];

  if (!types.includes(t1) || !types.includes(t2)) {
    console.log("Невірний тип аргументу. Перечитайте інструкцію.");
    return "failed";
  }

  if (!isFiniteNumber(v1) || !isFiniteNumber(v2)) {
    return "Invalid number";
  }

  if (v1 <= 0 || v2 <= 0) {
    return "Zero or negative input";
  }

  // Приймаємо узгодження як в методичці/прикладах:
  // a та b — катети, c — гіпотенуза
  // alpha лежить навпроти a, beta — навпроти b
  let a, b, c, alpha, beta;

  // -------- 1) ДВА КАТЕТИ --------
  if (t1 === "leg" && t2 === "leg") {
    a = v1;
    b = v2;

    // для великих чисел Math.hypot стабільніший ніж sqrt(a*a+b*b)
    c = Math.hypot(a, b);

    alpha = toDegrees(Math.atan2(a, b)); // tan(alpha)=a/b
    beta = 90 - alpha;
  }

  // -------- 2) КАТЕТ + ГІПОТЕНУЗА --------
  else if (
    (t1 === "leg" && t2 === "hypotenuse") ||
    (t2 === "leg" && t1 === "hypotenuse")
  ) {
    a = (t1 === "leg") ? v1 : v2;
    c = (t1 === "hypotenuse") ? v1 : v2;

    if (a >= c) return "Leg cannot be greater or equal to hypotenuse";

    b = otherLegFromLegAndHyp(a, c);

    alpha = toDegrees(Math.asin(a / c));
    beta = 90 - alpha;
  }

  // -------- 3) КАТЕТ + ПРОТИЛЕЖНИЙ КУТ (alpha) --------
  else if (
    (t1 === "leg" && t2 === "opposite angle") ||
    (t2 === "leg" && t1 === "opposite angle")
  ) {
    a = (t1 === "leg") ? v1 : v2;
    alpha = (t1 === "opposite angle") ? v1 : v2;

    if (alpha <= 0 || alpha >= 90) return "Angle must be acute";

    beta = 90 - alpha;

    const ar = toRadians(alpha);
    c = a / Math.sin(ar);
    b = otherLegFromLegAndHyp(a, c);
  }

  // -------- 4) КАТЕТ + ПРИЛЕГЛИЙ КУТ (beta) --------
  // adjacent angle — прилеглий до катета a => це beta
  else if (
    (t1 === "leg" && t2 === "adjacent angle") ||
    (t2 === "leg" && t1 === "adjacent angle")
  ) {
    a = (t1 === "leg") ? v1 : v2;
    beta = (t1 === "adjacent angle") ? v1 : v2;

    if (beta <= 0 || beta >= 90) return "Angle must be acute";

    alpha = 90 - beta;

    const br = toRadians(beta);
    // cos(beta) = a/c
    const cosb = Math.cos(br);
    if (cosb <= 0) return "Angle must be acute";

    c = a / cosb;
    // b = a * tan(beta) (стабільніше ніж sqrt(c^2-a^2) для дуже малих)
    b = a * Math.tan(br);
  }

  // -------- 5) ГІПОТЕНУЗА + КУТ (alpha) --------
  else if (
    (t1 === "hypotenuse" && t2 === "angle") ||
    (t2 === "hypotenuse" && t1 === "angle")
  ) {
    c = (t1 === "hypotenuse") ? v1 : v2;
    alpha = (t1 === "angle") ? v1 : v2;

    if (alpha <= 0 || alpha >= 90) return "Angle must be acute";

    beta = 90 - alpha;

    const ar = toRadians(alpha);
    a = c * Math.sin(ar);
    b = c * Math.cos(ar);
  }

  // -------- інакше несумісна пара --------
  else {
    console.log("Несумісна пара типів. Перечитайте інструкцію.");
    return "failed";
  }

  // фінальна перевірка на валідність результатів (для граничних тестів)
  const all = [a, b, c, alpha, beta];
  if (!all.every(isFiniteNumber) || a <= 0 || b <= 0 || c <= 0) {
    return "Invalid triangle";
  }

  console.log("a =", a);
  console.log("b =", b);
  console.log("c =", c);
  console.log("alpha =", alpha);
  console.log("beta =", beta);

  return "success";
}
