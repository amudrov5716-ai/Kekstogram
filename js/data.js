import {createIdGenerator, getRandomInteger} from './util.js';
import {PHOTO_COUNT, AVATAR_QUANITY,
  LIKES_QUANITY, COMMENTS_QUANITY,
   MESSAGES, NAMES} from './data-const.js';

// Функция создает один или два комментария случайно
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

// функция создает объект комментарий
const createUniqueIdComment = createIdGenerator();

const createComment = () => {
const id = createUniqueIdComment();
  const avatarId = getRandomInteger(AVATAR_QUANITY.MIN, AVATAR_QUANITY.MAX);
  const message = generateMessage();
  const nameId = getRandomInteger(0, NAMES.length - 1);
  return {
    id,
    avatar: `img/avatar-${avatarId}.svg`,
    message: message,
    name: NAMES[nameId],
  };
}

// функция создает массив объектов комментариев количеством от min до max
const createArrComments = () => Array.from(
  { length: getRandomInteger(COMMENTS_QUANITY.MIN, COMMENTS_QUANITY.MAX) },
  createComment
);

// Функция создает объект описание фотографии
const generatePhotoId = createIdGenerator();

const createPhoto = () => {
  const likes = getRandomInteger(LIKES_QUANITY.MIN, LIKES_QUANITY.MAX);
  const id = generatePhotoId();
  return {
    id,
    url: `photos/${id}.jpg`,
    description: `Описание фотографии - ${id}`,
    likes: likes,
    comments: createArrComments(),
  };
}

// Функция создает массив объектов описаний фотографий
const createArrPhotos = () => Array.from(
  {length: PHOTO_COUNT}, createPhoto
);

const similarPosts = createArrPhotos();

export {similarPosts};
