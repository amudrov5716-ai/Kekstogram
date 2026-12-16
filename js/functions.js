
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


// // Создание описаний фото целиком
// // Магические числа
// const PHOTO_COUNT = 25;
// const AVATAR_QUANITY = {MIN : 1, MAX : 6};
// const LIKES_QUANITY = {MIN : 15, MAX : 200};
// const COMMENTS_QUANITY = {MIN : 0, MAX : 30};


// // Варианты комментов
// const MESSAGES = [
//   'Всё отлично!',
//   'В целом всё неплохо. Но не всё.',
//   'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
//   'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
//   'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
//   'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'];

// // Варианты имён
// const NAMES = [
//   'Андрей',
//   'Алексей',
//   'Антон',
//   'Кирилл',
//   'Олег',
//   'Николай',
//   'Владимир',
//   'Иван',
//   'Игорь',
//   'Маруся'
// ];

// // Функция создает один или два комментария случайно
// const generateMessage = () => {
//   const randomMessage = () => {
//     return getRandomInteger(0, MESSAGES.length - 1);
//   }
//   if (getRandomInteger(1, 2) === 1) {
//     return MESSAGES[randomMessage()];
//   }
//   let message1 = randomMessage();
//   let message2 = randomMessage();
//   while (MESSAGES.length > 1 && message1 === message2) {
//     message2 = randomMessage();
//   }
//   return `${MESSAGES[message1]} ${MESSAGES[message2]}`;
// }

// // функция создает объект комментарий
// const createUniqueIdComment = createIdGenerator();

// const createComment = () => {
// const id = createUniqueIdComment();
//   const avatarId = getRandomInteger(AVATAR_QUANITY.MIN, AVATAR_QUANITY.MAX);
//   const message = generateMessage();
//   const nameId = getRandomInteger(0, NAMES.length - 1);
//   return {
//     id,
//     avatar: `img/avatar-${avatarId}.svg`,
//     message: message,
//     name: NAMES[nameId],
//   };
// }

// // функция создает массив объектов комментариев количеством от min до max
// const createArrComments = () => Array.from(
//   { length: getRandomInteger(COMMENTS_QUANITY.MIN, COMMENTS_QUANITY.MAX) },
//   createComment
// );

// // Функция создает объект описание фотографии
// const generatePhotoId = createIdGenerator();

// const createPhoto = () => {
//   const likes = getRandomInteger(LIKES_QUANITY.MIN, LIKES_QUANITY.MAX);
//   const id = generatePhotoId();
//   return {
//     id,
//     url: `photos/${id}.jpg`,
//     description: `Описание фотографии - ${id}`,
//     likes: likes,
//     comments: createArrComments(),
//   };
// }

// // Функция создает массив объектов описаний фотографий
// const createArrPhotos = () => Array.from(
//   { length: PHOTO_COUNT},
//   createPhoto
// );

// console.log(createArrPhotos());



////код создания карточек товара на js
// var cardsData = [
//   {
//     isAvailable: true,
//     imgUrl: 'device/item-1.jpg',
//     text: 'Селфи-палка для начинающих',
//     price: 200,
//     isSpecial: false
//   },
//   {
//     isAvailable: false,
//     imgUrl: 'device/item-2.jpg',
//     text: 'Профессиональная селфи-палка',
//     price: 1500,
//     isSpecial: false
//   },
//   {
//     isAvailable: true,
//     imgUrl: 'device/item-3.jpg',
//     text: 'Непотопляемая селфи-палка',
//     price: 2500,
//     isSpecial: false
//   },
//   {
//     isAvailable: true,
//     imgUrl: 'device/item-4.jpg',
//     text: 'Селфи-палка «Следуй за мной»',
//     price: 4900,
//     isSpecial: true,
//     specialPrice: 100
//   }
// ];

// var makeElement = function (tagName, className, text) {
//   var element = document.createElement(tagName);
//   element.classList.add(className);
//   if (text) {
//     element.textContent = text;
//   }
//   return element;
// };

// var createCard = function (product) {
//   var listItem = makeElement('li', 'product');

//   var title = makeElement('h2', 'product__title', product.text);
//   listItem.appendChild(title);

//   var picture = makeElement('img', 'product__image');
//   picture.src = product.imgUrl;
//   picture.alt = product.text;
//   listItem.appendChild(picture);

//   var price = makeElement('p', 'product__price', product.price);
//   listItem.appendChild(price);

//   var availabilityClass = 'product--available';
//   if (!product.isAvailable) {
//     availabilityClass = 'product--unavailable';
//   }
//   listItem.classList.add(availabilityClass);

//   if (product.isSpecial) {
//     listItem.classList.add('product--special');
//     var specialPrice = makeElement('p', 'product__special-price', product.specialPrice);
//     listItem.appendChild(specialPrice);
//   }

//   return listItem;
// };

// var cardList = document.querySelector('.products');

// for (var i = 0; i < cardsData.length; i++) {
//   var cardItem = createCard(cardsData[i]);
//   cardList.appendChild(cardItem);
//   }



// //Еще один код создания карточек товара на js
// var cardsData = [
//   {
//     inStock: true,
//     imgUrl: 'gllacy/choco.jpg',
//     text: 'Сливочно-кофейное с кусочками шоколада',
//     price: 310,
//     isHit: true,
//     specialOffer: 'Двойная порция сиропа бесплатно!'
//   },
//   {
//     inStock: false,
//     imgUrl: 'gllacy/lemon.jpg',
//     text: 'Сливочно-лимонное с карамельной присыпкой',
//     price: 125,
//     isHit: false
//   },
//   {
//     inStock: true,
//     imgUrl: 'gllacy/cowberry.jpg',
//     text: 'Сливочное с брусничным джемом',
//     price: 170,
//     isHit: false
//   },
//   {
//     inStock: true,
//     imgUrl: 'gllacy/cookie.jpg',
//     text: 'Сливочное с кусочками печенья',
//     price: 250,
//     isHit: false
//   },
//   {
//     inStock: true,
//     imgUrl: 'gllacy/creme-brulee.jpg',
//     text: 'Сливочное крем-брюле',
//     price: 190,
//     isHit: false
//   }
// ];

// var constructorElement = function (nameFather, nameElement, text, classElement) {
//   var element = document.createElement(nameElement);
//   element.textContent = text;
//   element.classList.add(classElement);
//   nameFather.appendChild(element);
//   return nameFather;
// }

// var card = function (arr) {
//   var cardOne = document.createElement('li');
//   cardOne.classList.add('good');


//   var classStock = 'good--unavailable';
//   if (arr.inStock) {
//     classStock = 'good--available';
//   }
//   cardOne.classList.add(classStock);

//  constructorElement(cardOne, 'h2', arr.text, 'good__description');



//   var imagen = document.createElement('img');
//   imagen.classList.add('good__image');
//   imagen.src = arr.imgUrl;
//   imagen.alt = arr.text;
//   cardOne.appendChild(imagen);

//  var price = `${arr.price}\u20BD/кг`;
//   constructorElement(cardOne, 'p', price, 'good__price');


// if (arr.isHit) {
//   cardOne.classList.add('good--hit');
//   constructorElement(cardOne, 'p', arr.specialOffer, 'good__special-offer');
//   }


//   return cardOne;
// }

// var good = document.querySelector('.goods');
// var cardItem;
// for (let i = 0; i < cardsData.length; i++) {
//   cardItem = card(cardsData[i]);
//   good.appendChild(cardItem);
// }
// /* Техническое задание

//  Помнишь магазин мороженого? Нужно создать карточки товаров, основываясь на данных, полученных с сервера.

// Данные — массив объектов cardsData, один элемент соответствует одному товару. У каждого объекта есть следующие свойства:

// - inStock — доступность товара. Если значение true — товар доступен (для такого продукта верстальщик подготовил класс good--available), если false — продукта нет в наличии (товар с классом good--unavailable).
// - imgUrl — ссылка на изображение товара.
// - text — название продукта.
// - price — цена.
// - isHit — является ли товар хитом продаж. Если значение true — продукт «хитовый». Для такого товара подготовлен класс good--hit.
// - specialOffer — специальное предложение, которое есть только у хита продаж. Должно находиться в абзаце с классом good__special-offer и быть самым последним дочерним элементом в карточке.

// Вот пример вёрстки одной карточки в каталоге:

// <ul class="goods">
//   <li class="good">
//     <h2 class="good__description">Сливочно-кофейное с кусочками шоколада</h2>
//     <img class="good__image" src="gllacy/choco.jpg" alt="Сливочно-кофейное с кусочками шоколада">
//     <p class="good__price">110₽/кг</p>
//   </li>
//   ...
// </ul>

// Обрати внимание, что текст в атрибуте alt у изображения должен быть таким же, как и название товара.

// Создай функцию renderCards, которая будет принимать на вход массив данных, вызови её, передав cardsData, и отрисуй на странице карточки мороженого.

// */

// //Код взаимодействия с пользователем, открыть попап нажатием на кнопку
// //  не переходя по ссылке, закрыть попап нажатием на кнопку и нажатием на ESC.
// let popup = document.querySelector('.popup');
// let button = document.querySelector('.button-show');
// let buttonHide = document.querySelector('.button-hide');
// button.addEventListener('click', function (evt) {
//   evt.preventDefault();
//   popup.classList.add('popup--open');
//   });
// buttonHide.addEventListener('click', function () {
//   popup.classList.remove('popup--open');
//   });
// document.addEventListener('keydown', function (evt) {
//   if(evt.keyCode == 27) {
//     popup.classList.remove('popup--open');
//     }
//   });

// /* Техническое задание

// Нужно запрограммировать взаимодействие с пользователем.

// В разметке есть попап (класс 'popup').

// Клик по кнопке «Показать подробности» (класс 'button-show') должен вызвать показ окна на странице. У попапа должен появиться класс 'popup--open'.

// Клик крестику в теле попапа (класс 'button-hide') должен спрятать окно со страницы. Для этого нужно удалить класс 'popup--open' у окна.

// Кроме этого, если окно на странице, а пользователь нажал клавишу ESC, попап тоже должен исчезнуть. Закрытие попапа должно срабатывать только по этой клавише, нажатие на другие клавиши не должны влиять на положение всплывающего окна.

// И не забывай, что кнопка «Показать подробности» свёрстана ссылкой. Не забудь отменить переход по этой ссылке.

// */


// //Код описание ниже
// var pictures = [
//   'gallery-tomato/tomato-red-large.jpg',
//   'gallery-tomato/tomato-yellow-large.jpg',
//   'gallery-tomato/tomato-strange-large.jpg'
// ];

// var prewiewElements = document.querySelectorAll('.gallery__picture-preview');
// var bigPicture = document.querySelector('.full-picture');

// var addSrc = function (prewElement, picture) {

// prewElement.addEventListener('click', function () {
//   bigPicture.src = picture;
//   });

//   }
//   for(var i = 0; i < pictures.length; i++) {
//     addSrc(prewiewElements[i], pictures[i]);
//     }

// /* Техническое задание

//  Нужно оживить галерею с фотографиями товаров.

// В галерее есть миниатюры (элементы с классом 'gallery__picture-preview') и большое изображение (класс 'full-picture').

// После клика по превью большая фотография должна поменяться. Большое изображение должно быть таким же, как и в миниатюре, только большего размера.

// Пути к полноразмерным фотографиям находятся в массиве pictures. Порядок элементов в массиве такой же, как и порядок миниатюр в разметке.

// */



// //Код добавление комментариев,
// // с выбором приоритетная задача(добавить класс)
// // или не приоритетная
// let list = document.querySelector('.todo-list');
// let input = document.querySelector('.todo-input');
// let form = document.querySelector('.todo-form');
// let priority = document.querySelector('.todo-priority');

// priority.onclick = function () {
//   priority.classList.toggle('is-important');
//   if (priority.classList.contains('is-important')) {
//     priority.textContent = 'Важная задача';
//   } else {
//     priority.textContent = 'Обычная задача';
//   }
// };

// form.onsubmit = function (evt) {
//   evt.preventDefault();
//   let task = document.createElement('li');
//   task.textContent = input.value;
//   list.append(task);

//   if(priority.classList.contains('is-important')) {
//     task.classList.add('is-important');

//   }

// };

// /*
// 1. Каждая задача в списке — это элемент li. При отправке формы (переменная form) новая задача добавляется в конец списка (переменная list).
// 2. Текст задачи берётся из поля ввода (переменная input).
// 3. Если у переключателя приоритета (переменная priority) есть класс is-important, то новой задаче также добавляется класс is-important.
// 4. Бонус: после того, как задача добавится в список, поле ввода можно очистить. Но можно не очищать. Подходят оба варианта.
// */




// //Код рабочая клавиатура
// /*
// Кнопки с буквами и «пробел» имеют класс key, а дисплей — класс display.

// При клике на кнопку с буквой или пробелом текстовое содержимое этой кнопки должно добавляться к текстовому содержимому дисплея.

// Кнопка очистки имеет класс clear. При клике на неё весь текст внутри дисплея должен удаляться, для этого в текстовое содержимое дисплея нужно записать пустую строку.
// */
// let buttons = document.querySelectorAll('.key');
// let display = document.querySelector('.display');
// let clear = document.querySelector('.clear');
// console.log(buttons);
// console.log(display);

// for(let button of buttons){
//   button.addEventListener('click', function() {
//     let buttonText;
//     buttonText = button.textContent;
//     display.append(buttonText);
//     })

//   }
//   clear.addEventListener('click', function() {
//     display.textContent = "";
//     });



// // Содержимое Template - document-fragment
// var messageTemplate = document.querySelector('#message-template').content;
// // Шаблон сообщения из Тemplate
// var blockMessage = messageTemplate.querySelector('.chat-message');
// // Контейнер куда добавлять новое сообщение
// var list = document.querySelector('.chat-content');
// // Форма из оторой отправляются сообщения
// var chatForm = document.querySelector('.chat-form');
// // Поле ввода сообщения
// var chatFormInput = chatForm.querySelector('.chat-form-input');
// // Кнопка отправить
// var buttonForm = document.querySelector('.chat-form-button');

// //Функция удаления элемента по нажатию кнопки удалить
// // var defoltItem = function (item) {
// // buttonExit.addEventListener('click', function() {
// //   item.remove();
// //   })
// // }




// buttonForm.addEventListener('click', function(evt) {
//   evt.preventDefault();
// // Клон шаблона
// var message = blockMessage.cloneNode(true);
// var messageText = message.querySelector('.chat-message-text');
// // Кнопка крестик(закрыть)
// var buttonExit = message.querySelector('.chat-message-button');
// messageText.textContent = chatFormInput.value;
// list.appendChild(message);
// chatFormInput.value = '';
// console.log(list);
// console.log(buttonExit);
// buttonExit.addEventListener('click', function() {
// message.remove();
// });
//  });



/*

Нужно запрограммировать мессенджер. Как должна работать программа:

— Шаблон сообщения находится в теге template с идентификатором message-template.

— В блоке сообщения (класс chat-message) должен быть текст сообщения, кнопка удаления и имя пользователя.

— Новое сообщение добавляется в конец контейнера с классом chat-content.

— Чтобы добавить новое сообщение, нужно ввести текст в поле ввода (элемент с классом chat-form-input) и нажать кнопку «Отправить» (отправляет данные из формы с классом chat-form).

- Чтобы удалить сообщение, нужно кликнуть по кнопке с крестиком (элемент с классом chat-message-button). Эта кнопка появляется при наведении на сообщение.


*/


////Код репедеринга постов
// import {similarPosts} from './data.js';
// console.log(similarPosts);

// let templateCreateArrPhotos = document.querySelector('#picture').content.querySelector('.picture');
// let photoContainer = document.querySelector('.pictures');
// let arrPhotos = similarPosts;
// let fragment = document.createDocumentFragment();

// arrPhotos.forEach(({url, description, likes, comments}) => {
//   const elementPhoto = templateCreateArrPhotos.cloneNode(true);
// elementPhoto.querySelector('.picture__img').src = url;
// elementPhoto.querySelector('.picture__img').alt = description;
// elementPhoto.querySelector('.picture__comments').textContent = likes;
// elementPhoto.querySelector('.picture__likes').textContent = comments.length;
// fragment.append(elementPhoto);
// });
// photoContainer.append(fragment);



////Функция репедеринга постов на основе предыдущей
// const templateSample = document.querySelector('#picture').content.querySelector('.picture');
// const emptyFragment = document.createDocumentFragment();

// const renderPosts = function (conteiner, funcSimilarPosts) {
//   funcSimilarPosts.forEach(({ url, description, likes, comments }) => {
//     const cloneSample = templateSample.cloneNode(true);
//     const photoImg = cloneSample.querySelector('.picture__img')
//     photoImg.src = url;
//     photoImg.alt = description;
//     cloneSample.querySelector('.picture__likes').textContent = likes;
//     cloneSample.querySelector('.picture__comments').textContent = comments.length;
//     emptyFragment.append(cloneSample);
//   });

//   conteiner.append(emptyFragment);
// };

// export { renderPosts };
