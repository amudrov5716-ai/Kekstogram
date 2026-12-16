import { similarPosts } from './data';
import { renderPosts } from './miniature-rendering.js';
const photoConteiner = document.querySelector('.pictures');

renderPosts(photoConteiner, similarPosts);
