

// Обратите внимание, в тексте задания вы будете встречать текст в фигурных скобках. Такой текст будет означать, что на месте этого текста должно появиться значение, которое вы возьмёте из данных. Например, в шаблоне может быть написано <div>{{x}}</div>, и это будет значить, что {{x}} нужно заменить на значение переменной x. Если переменная будет равна 100, то разметка должна выглядеть как <div>100</div>. Фигурные скобки в этой записи ничего не значат, они просто показывают, что закончилась разметка и в этом месте будут стоять данные. Сами фигурные скобки переносить в разметку не нужно.

// В файле main.js напишите необходимые функции для создания массива из 25 сгенерированных объектов. Каждый объект массива — описание фотографии, опубликованной пользователем.

// Структура каждого объекта должна быть следующей:

// id, число — идентификатор опубликованной фотографии. Это число от 1 до 25. Идентификаторы не должны повторяться.

// url, строка — адрес картинки вида photos/{{i}}.jpg, где {{i}} — это число от 1 до 25. Адреса картинок не должны повторяться.

// description, строка — описание фотографии. Описание придумайте самостоятельно.

// likes, число — количество лайков, поставленных фотографии. Случайное число от 15 до 200.

// comments, массив объектов — список комментариев, оставленных другими пользователями к этой фотографии. Количество комментариев к каждой фотографии — случайное число от 0 до 30. Все комментарии генерируются случайным образом. Пример описания объекта с комментарием:

// {
//   id: 135,
//   avatar: 'img/avatar-6.svg',
//   message: 'В целом всё неплохо. Но не всё.',
//   name: 'Артём',
// }

//         Копировать



// У каждого комментария есть идентификатор — id — любое число. Идентификаторы не должны повторяться.

// Поле avatar — это строка, значение которой формируется по правилу img/avatar-{{случайное число от 1 до 6}}.svg. Аватарки подготовлены в директории img.

// Для формирования текста комментария — message — вам необходимо взять одно или два случайных предложения из представленных ниже:

// Всё отлично!
// В целом всё неплохо. Но не всё.
// Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.
// Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.
// Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.
// Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!

//         Копировать



// Имена авторов также должны быть случайными. Набор имён для комментаторов составьте сами. Подставляйте случайное имя в поле name.




const PHOTO_COUNT = 25;
const AVATAR_COUNT = 6;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MIN_COMMENTS = 0;
const MAX_COMMENTS = 30;

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'];

const NAMES = [
  'Андрей',
  'Алексей',
  'Антон',
  'Кирилл',
  'Олег',
  'Николай',
  'Владимир',
  'Иван',
  'Игорь',
  'Маруся'
];

const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

const generateMessage = () => {
  const randomMessage = () => {
    return getRandomInteger(0, MESSAGES.length - 1);
  }
  if (getRandomInteger(1, 2) === 1) {
    return MESSAGES[randomMessage()];
  }
  let message1 = randomMessage();
  let message2 = randomMessage();
  while (MESSAGES.length > 1 && message1 === message2) {
    message2 = randomMessage();
  }
  return `${MESSAGES[message1]} ${MESSAGES[message2]}`;
}

const createIdGenerator = () => {
  let lastGeneratedId = 0;
  return () => {
    lastGeneratedId += 1;
    return lastGeneratedId;
  };
};

const createUniqueIdComment = createIdGenerator();

const createComment = () => {
  const avatarId = getRandomInteger(1, AVATAR_COUNT);
  const message = generateMessage();
  const nameId = getRandomInteger(0, NAMES.length - 1);
  return {
    id: createUniqueIdComment(),
    avatar: `img/avatar-${avatarId}.svg`,
    message: message,
    name: NAMES[nameId],
  };
}

const createArrComments = () => Array.from(
  { length: getRandomInteger(MIN_COMMENTS, MAX_COMMENTS) },
  createComment
);

const generatePhotoId = createIdGenerator();

const createPhoto = () => {
  const likes = getRandomInteger(MIN_LIKES, MAX_LIKES);
  const id = generatePhotoId();
  return {
    id,
    url: `photos/${id}.jpg`,
    description: `Описание фотографии - ${id}`,
    likes: likes,
    comments: createArrComments(),
  };
}

const createArrPhotos = () => Array.from(
  { length: PHOTO_COUNT },
  createPhoto
);

console.log(createArrPhotos());
