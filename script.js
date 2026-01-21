var a
a = 4
console.log(a)
var b = "Hello"
console.log(b)
var c
console.log(c)
var p = "privet"
console.log(a / p)
var yes = true
var no = false
console.log(yes)
console.log(no)

var sum = prompt("Введите сумму");

if (sum === null) {
    console.log("Отмена");
} else {
    sum = Number(sum); // только здесь превращаем в число
    if (isNaN(sum)) {
        console.log("Ошибка! Введите число");
    } else {
        console.log("Правильно, сумма: " + sum);
    }
}
var discount
if (sum < 100) {
    discount = 0;
} else if (sum >= 100 && sum < 500 ) {
    discount = 5;
} else if (sum >= 500 && sum < 1000 ) {
    discount = 10;
} else {
    discount = 15;
}
console.log(sum * discount / 100)

var total

total = sum - (sum * discount / 100)

total = total.toFixed(2);

console.log("Сумма: " + sum + ", Скидка: " + discount + "%, Итог: " + total);


