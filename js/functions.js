
// Задание 2.33(блок 2)
// // Функция сравнения длины строки
// function checkTheLength(str, maxLength) {
//   if (str.length <= maxLength) {
//     console.log(true);
//   } else {
//     console.log(false);
//   }
// }

// // Строка короче 20 символов
// checkTheLength('проверяемая строка', 20); // true
// // Длина строки ровно 18 символов
// checkTheLength('проверяемая строка', 18); // true
// // Строка длиннее 10 символов
// checkTheLength('проверяемая строка', 10); // false

// // Функция проверки на палиндром
// function checkStringPalindrom(str) {
//   str = str.replaceAll(" ", '').toLowerCase();
//   const reverStr = str.split('').reverse().join('');
//   if (str === reverStr) {
//     console.log(true);
//   } else {
//     console.log(false);
//   }
// }

// function checkStringPalindrom(str) {
//   str = str.replaceAll(" ", '').toLowerCase();
//   console.log(str);
//   let reverStr = '';
//   for(let i = (str.length - 1); i >= 0; i--) {
//     reverStr += str[i];
//   }
//   if (str === reverStr) {
//     console.log(true);
//   } else {
//     console.log(false);
//   }
// }
// checkStringPalindrom('потолдок');
// checkStringPalindrom('Потоп');
// checkStringPalindrom('п от оп');

// //Функция оставляющая из строки только числа
// function extractsDigits(str) {
//   str = (str + '');
//   let numberStr = '';

//   for (let i = 0; i <= str.length; i++) {
//     const value = parseInt(str[i], 10);
//     if (!isNaN(value)) {
//       numberStr += value;
//     }
//   }

//   if (numberStr === '') {
//     console.log(NaN);
//   } else {
//     console.log(+numberStr);
//   }
// }
// extractsDigits('2023 год'); // 2023
// extractsDigits('ECMAScript 2022'); // 2022
// extractsDigits('1 кефир, 0.5 батона'); // 105
// extractsDigits('агент 007'); // 7
// extractsDigits('а я томат'); // NaN
// extractsDigits(2023); // 2023
// extractsDigits(-1); // 1
// extractsDigits(1.5); // 15


// //Функция вычисления прохождения квалификации по трем
// // лучшим результатам(по среднему значению из трех лучших) в
// // сравнении с qualificationDistance

// let attempts = [120, 150, 160, 201, 203, 180, 202];

// function verifiesQualification(...arrey) {

//   const qualificationDistance = 200;
//   let qualified = false;
//   let averageBest = 0;

//   for (let index = 0; index < attempts.length; index++) {

//     let maxNumber = attempts[index];

//     for (let i = index + 1; i < attempts.length; i++) {
//       if (maxNumber < attempts[i]) {
//         maxNumber = attempts[i];
//         const firstNumber = attempts[index];
//         attempts[index] = maxNumber;
//         attempts[i] = firstNumber;
//       }
//     }
//   }
//   console.log(attempts);

//   let summFreeNumber = 0;

//   for (let j = 0; j < 3; j++) {
//     summFreeNumber += attempts[j];
//   }

//   averageBest = summFreeNumber / 3;
//   console.log(averageBest);

//   if (averageBest > qualificationDistance) {
//     qualified = true;
//   }
//   console.log(qualified);
// }

// verifiesQualification(attempts);


// //Функция расчета стоимости проекта в зависимости
// // от времени и срочности(true, false)
// const getPrice = function (timeProject, urgencyProject) {
//   let fixedRate = 1500;
//   if (urgencyProject) {
//     timeProject /= 2;
//     fixedRate *= 2.5;
//   }
//   if (timeProject > 150) {
//     fixedRate -= 250;
//   }
//   return timeProject * fixedRate;
// };

// getPrice(320, true);


// //Функция определения коэффициента полезности игрока и процента забитых
// //голов и добавления их в объекты массива игроков
// const getStatistics = function (players) {

//   let totalGols = 0;

//   for (let i = 0; i < players.length; i++) {
//     totalGols += players[i].goals;
//     players[i].coefficient = players[i].goals * 2 + players[i].passes;
//   }

//   for (let j = 0; j < players.length; j++) {
//     players[j].percent = Math.round(players[j].goals / totalGols * 100);
//   }
//   return players;
// };

// getStatistics([{name : 'Lionel', goals : 100, passes : 80}, {name : 'Crishtianu', goals : 86, passes : 76}, {name : 'Kilian', goals : 79, passes : 73}]);
// console.log(getStatistics([{name : 'Lionel', goals : 100, passes : 80}, {name : 'Crishtianu', goals : 86, passes : 76}, {name : 'Kilian', goals : 79, passes : 73}]));


// //Функция магазин компьютеров, считает стоимость компа
// // в зависимости от его составляющих
// const processorPrice = {
//   'i5': 5000,
//   'i7': 10000
// };

// const displayPrice = {
//   13: 5000,
//   15: 10000
// };

// const memoryPrice = {
//   8: 3000,
//   16: 4000
// };

// const buildComputer = function (memory, display, processor) {
//   let customComputer = {
//     basicPrice: 5000,
//     processor: processor,
//     display: display,
//     memory: memory,

//     getDescription: function () {
//       return 'компьютер с процессором ' + this.processor + ', диагональю ' + this.display + ', оперативной памятью ' + this.memory;
//     },

//     getPrice: function () {
//       return this.basicPrice + processorPrice[this.processor] + displayPrice[this.display] + memoryPrice[this.memory];
//     }
//   };

//   return customComputer;
// };

// let myComputer = buildComputer(8, 13, 'i7');
// console.log('В корзине ' + myComputer.getDescription() + ' стоимостью ' + myComputer.getPrice());


// Задание 4.20
// Функция создать объект повторяющихся слов и их кол-вом
// let getRepeats = function (arr) {
// let object = {};
//  for (let key of arr) {
//   if (object[key]) {
//     object[key] += 1;
//   } else {
//      object[key] = 1;
//     }

//   }
//   console.log( object);
//  }

//   let aaa = ['леха' , 'маша', 'рита', 'леха' ,'люся', 'рита', 'леха']
// getRepeats(aaa);




// Функция объединения двух массивов в объект пары ключ массив 1 значение массив 2
//  let object = [];
//  let getZippedArrays = function (arr1, arr2) {

//   for (let i = 0; i < arr1.length; i++) {
//   object[arr1][i] = object[arr2][i];
//     }
//     console.log(object);
//   }


//

// function createIdGenerator (min, max)  {
//   const usedIds = new Set();
//   return () => {
//     if (usedIds.size >= (max - min + 1)) {
//       throw new Error('Диапазон уникальных ID исчерпан');
//     }
//     let id = findsRandomNumber(min, max);
//     while (usedIds.has(id)) {
//       id = findsRandomNumber(min, max);
//     }
//     usedIds.add(id);
//     return id;
//   };
// };

// Функция как вписывается длина переговоров в рамки рабочего дня
// function clock (startWork, endWork, start, duration) {

// function clockOfMinute (str) {
// let arr = str.split(':');
// return +arr[0] * 60 + +arr[1];
// }

// if (clockOfMinute(start) >= clockOfMinute(startWork) && clockOfMinute(start) + duration <= clockOfMinute(endWork)) {
// return true;
// }
// return false;
// }


// console.log(clock('08:00', '17:30', '14:00', 90)); // true
// console.log(clock('8:0', '10:0', '8:0', 120));     // true
// console.log(clock('08:00', '14:30', '14:00', 90)); // false
// console.log(clock('14:00', '17:30', '08:0', 90));  // false
// console.log(clock('8:00', '17:30', '08:00', 900)); // false

//Функция объединяет массивы в объект имя, цвет, цвет глаз
// const NAMES = [
//   'Иван',
//   'Хуан Себастьян',
//   'Мария',
//   'Кристоф',
//   'Виктор',
//   'Юлия',
//   'Люпита',
//   'Вашингтон',
// ];
// const SURNAMES = [
//   'да Марья',
//   'Верон',
//   'Мирабелла',
//   'Вальц',
//   'Онопко',
//   'Топольницкая',
//   'Нионго',
//   'Ирвинг',
// ];
// const COAT_COLORS = [
//   'rgb(101, 137, 164)',
//   'rgb(241, 43, 107)',
//   'rgb(146, 100, 161)',
//   'rgb(56, 159, 117)',
//   'rgb(215, 210, 55)',
//   'rgb(0, 0, 0)',
// ];
// const EYES_COLORS = [
//   'black',
//   'red',
//   'blue',
//   'yellow',
//   'green',
// ];

// const getRandomInteger = (a, b) => {
//   const lower = Math.ceil(Math.min(a, b));
//   const upper = Math.floor(Math.max(a, b));
//   const result = Math.random() * (upper - lower + 1) + lower;
//   return Math.floor(result);
// };

// const createWizard = () => {
//   const randomNameIndex = getRandomInteger(0, NAMES.length - 1);
//   const randomSurnameIndex = getRandomInteger(0, SURNAMES.length - 1);

//   return {
//     name: NAMES[randomNameIndex] + ' ' + SURNAMES[randomSurnameIndex],
//     coatColor: COAT_COLORS[getRandomInteger(0, COAT_COLORS.length - 1)],
//     eyesColor: EYES_COLORS[getRandomInteger(0, EYES_COLORS.length - 1)],
//   };
// };

// console.log(
//   createWizard()
// );
