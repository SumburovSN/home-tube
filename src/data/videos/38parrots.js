export const parrots = [
  {
    title: '1.38 попугаев',    
    duration: '08:00',
    video: '/videos/38-parrots/38-parrots.mp4',
    thumbnail: '/thumbnails/38-parrots.jpg',
  },
  {
    title: '2.Бабушка Удава',
    duration: '07:48',
    video: '/videos/38-parrots/boa-grandmother.mp4',
    thumbnail: '/thumbnails/boa-grandmother.jpg',
  },
  {
    title: '3.Как лечить Удава',
    duration: '09:27',
    video: '/videos/38-parrots/how-to-treat-boa.mp4',
    thumbnail: '/thumbnails/how-to-treat-boa.jpg',
  },
  {
    title: '4.Куда идёт Слонёнок',
    duration: '08:13',
    video: '/videos/38-parrots/where-the-little-elephant-is-going.mp4',
    thumbnail: '/thumbnails/where-the-little-elephant-is-going.jpg',
  },
  {
    title: '5.А вдруг получится',
    duration: '06:45',
    video: '/videos/38-parrots/what-if-it-works.mp4',
    thumbnail: '/thumbnails/what-if-it-works.jpg',
  },
  {
    title: '6.Привет Мартышке',
    duration: '09:11',
    video: '/videos/38-parrots/hello-to-monkey.mp4',
    thumbnail: '/thumbnails/hello-to-monkey.jpg',
  },
  {
    title: '7.Зарядка для хвоста',
    duration: '09:38',
    video: '/videos/38-parrots/exercises-for-tail.mp4',
    thumbnail: '/thumbnails/exercises-for-tail.jpg',
  },
  {
    title: '8.Завтра будет завтра',
    duration: '08:53',
    video: '/videos/38-parrots/tomorrow-will-be-tomorrow.mp4',
    thumbnail: '/thumbnails/tomorrow-will-be-tomorrow.jpg',
  },
  {
    title: '9.Великое закрытие',
    duration: '08:57',
    video: '/videos/38-parrots/great-closing.mp4',
    thumbnail: '/thumbnails/great-closing.jpg',
  },
  {
    title: '10.Ненаглядное пособие',
    duration: '09:30',
    video: '/videos/38-parrots/visual-aid.mp4',
    thumbnail: '/thumbnails/visual-aid.jpg',
  },
].map((el) => ({
  ...el,
  category: '38 попугаев',
  categoryId: '38-parrots',
}));