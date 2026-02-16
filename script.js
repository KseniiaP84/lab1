console.log("ІНСТРУКЦІЯ:");
console.log("triangle(value1, type1, value2, type2)");
console.log("Можливі типи:");
console.log("leg, hypotenuse, adjacent angle, opposite angle, angle");
console.log("Кути вводити у градусах.");
console.log("-----------------------------------");

function toRadians(deg) {
    return deg * Math.PI / 180;
}

function toDegrees(rad) {
    return rad * 180 / Math.PI;
}

function triangle(v1, t1, v2, t2) {

    const types = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];

    if (!types.includes(t1) || !types.includes(t2)) {
        console.log("Невірний тип аргументу. Перечитайте інструкцію.");
        return "failed";
    }

    if (v1 <= 0 || v2 <= 0) {
        return "Zero or negative input";
    }

    // Нормалізація порядку
    let a, b, c, alpha, beta;

    // Якщо задані катет і гіпотенуза
    if ((t1 === "leg" && t2 === "hypotenuse") ||
        (t2 === "leg" && t1 === "hypotenuse")) {

        let leg = (t1 === "leg") ? v1 : v2;
        let hyp = (t1 === "hypotenuse") ? v1 : v2;

        if (leg >= hyp) {
            return "Leg cannot be greater or equal to hypotenuse";
        }

        a = leg;
        c = hyp;
        b = Math.sqrt(c * c - a * a);

        alpha = toDegrees(Math.asin(a / c));
        beta = 90 - alpha;
    }

    // Якщо задані катет і протилежний кут
    else if ((t1 === "leg" && t2 === "opposite angle") ||
             (t2 === "leg" && t1 === "opposite angle")) {

        let leg = (t1 === "leg") ? v1 : v2;
        let angle = (t1 === "opposite angle") ? v1 : v2;

        if (angle >= 90) {
            return "Angle must be acute";
        }

        alpha = angle;
        beta = 90 - alpha;

        a = leg;
        c = a / Math.sin(toRadians(alpha));
        b = Math.sqrt(c * c - a * a);
    }

    // Якщо задані гіпотенуза і гострий кут
    else if ((t1 === "hypotenuse" && t2 === "angle") ||
             (t2 === "hypotenuse" && t1 === "angle")) {

        let hyp = (t1 === "hypotenuse") ? v1 : v2;
        let angle = (t1 === "angle") ? v1 : v2;

        if (angle >= 90) {
            return "Angle must be acute";
        }

        c = hyp;
        alpha = angle;
        beta = 90 - alpha;

        a = c * Math.sin(toRadians(alpha));
        b = c * Math.cos(toRadians(alpha));
    }

    else {
        console.log("Несумісна пара типів. Перечитайте інструкцію.");
        return "failed";
    }

    console.log("a =", a);
    console.log("b =", b);
    console.log("c =", c);
    console.log("alpha =", alpha);
    console.log("beta =", beta);

    return "success";
}

