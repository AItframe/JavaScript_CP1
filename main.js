// Задача 1

let price = 10000;
let range = "day";
let range_ru = ":/"

if (range === "month")
{
    range_ru = "месяц";
}
else if (range === "day")
{
    range_ru = "день";
}
else if (range === "week")
{
    range_ru = "неделю";
}

console.log(price + " Р в " + range_ru);


// Задача 2

let temp = 25;
let weather = "clear";
let activity;

if (temp >= 25 && weather === "clear")
{
    activity = "golf";
}
else if ((temp >= 10 && temp <= 24) || weather === "cloudy")
{
    activity = "bowling";
}
else
{
    activity = "hiking";
}

console.log(activity);


//Задача 3

let a = 6;
let b = 6;
let sign = '*';
let result;

if (sign === '+')
{
    result = a + b;
    console.log(result);
}
else if (sign === '-')
{
    result = a - b;
    console.log(result);
}
else if (sign === '*')
{
    result = a * b;
    console.log(result);
}
else if (sign === '/')
{
    if (b === 0)
    {
        console.log("Делить на 0 нельзя!");
    }
    else
    {
        result = a / b;
        console.log(result);
    }
}
else
{
    console.log("Операция нераспрознана");
}


//Задача 4

let word = "меню";
let result1 = (Math.sqrt(word.length));

if (result1 % 1 === 0)
{
    console.log('1');
}
else
{
    console.log('0');
}