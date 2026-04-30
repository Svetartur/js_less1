let num = prompt("квадрат:");
alert(num ** 2);

let n1 = +prompt("первое число:");
let n2 = +prompt("второе число:");
alert((n1 + n2) / 2);

let side = prompt("длинf стороны квадрата:");
alert(side ** 2);

const kmMIles = 0.621371;
let km = prompt("Сколько километров?");
alert(km * kmMIles);

let a = +prompt("Число 1:");
let b = +prompt("Число 2:");
alert(`Сумма: ${a + b}\nРазность: ${a - b}\nПроизведение: ${a * b}\nЧастное: ${a / b}`);

let vA = +prompt("a:");
let vB = +prompt("b:");
alert(`X = ${-valB / valA}`);

let hours = +prompt("часы:");
let mins = +prompt("время:");
let totalMinsLeft = (24 * 60) - (hours * 60 + mins);
let hLeft = Math.floor(totalMinsLeft / 60);
let mLeft = totalMinsLeft % 60;
alert(`Осталось ${hLeft} чfcjd и ${mLeft} минут`);

let num3 = +prompt("трехзначное число:");
alert(Math.floor(num3 / 10) % 10);

let num5 = prompt("пятезначное число:");
let lastDigit = num5 % 10;
let rest = Math.floor(num5 / 10);
alert(lastDigit + "" + rest);

let sales = +prompt("сумма продаж за месяц:");
alert(`Зарплата: ${250 + (sales * 0.1)}$`);