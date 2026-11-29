export const alice = [
  {
    title: 'Алиса в Зазеркалье. Часть 1',
    duration: '09:36',
    video: '/videos/alice/alice-through-looking-glass1.mp4',
    thumbnail: '/thumbnails/alice-through-looking-glass1.jpg',
  },
  {
    title: 'Алиса в Зазеркалье. Часть 2',
    duration: '08:50',
    video: '/videos/alice/alice-through-looking-glass2.mp4',
    thumbnail: '/thumbnails/alice-through-looking-glass2.jpg',
  },
  {
    title: 'Алиса в Зазеркалье. Часть 3',
    duration: '10:06',
    video: '/videos/alice/alice-through-looking-glass3.mp4',
    thumbnail: '/thumbnails/alice-through-looking-glass3.jpg',
  },
  {
    title: 'Алиса в Зазеркалье. Часть 4',
    duration: '10:06',
    video: '/videos/alice/alice-through-looking-glass4.mp4',
    thumbnail: '/thumbnails/alice-through-looking-glass4.jpg',
  },
  {
    title: 'Алиса в Стране Чудес',
    duration: '28:21',
    video: '/videos/alice/alice-in-wonderland.webm',
    thumbnail: '/thumbnails/alice-in-wonderland.jpg',
  },
].map((el) => ({
  ...el,
  category: 'Алиса',
  categoryId: 'alice',
}));