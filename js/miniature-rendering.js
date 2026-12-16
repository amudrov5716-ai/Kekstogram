import { similarPosts } from './data';

const templateSample = document.querySelector('#picture').content.querySelector('.picture');
const emptyFragment = document.createDocumentFragment();

const renderPosts = function (conteiner, funcSimilarPosts) {
  funcSimilarPosts.forEach(({ url, description, likes, comments }) => {
    const cloneSample = templateSample.cloneNode(true);
    const photoImg = cloneSample.querySelector('.picture__img')
    photoImg.src = url;
    photoImg.alt = description;
    cloneSample.querySelector('.picture__likes').textContent = likes;
    cloneSample.querySelector('.picture__comments').textContent = comments.length;
    emptyFragment.append(cloneSample);
  });

  conteiner.append(emptyFragment);
};

export { renderPosts };
