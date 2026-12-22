export const bremenskie = [
  {
    title: '1. Бременские музыканты',    
    duration: '20:28',
    video: '/videos/bremenskie/1.bremenskie-muzykanty.mp4',
    thumbnail: '/thumbnails/1.bremenskie-muzykanty.jpg',
  },
  {
    title: '2. По следам бременских музыкантов',    
    duration: '18:33',
    video: '/videos/bremenskie/2.po-sledam-bremenskih-muzykantov.mp4',
    thumbnail: '/thumbnails/2.po-sledam-bremenskih-muzykantov.jpg',
  },
  {
    title: '3. Новые Бременские музыканты',
    duration: '55:58',
    video: '/videos/bremenskie/3.novye-bremenskie.mp4',
    thumbnail: '/thumbnails/3.novye-bremenskie.jpg',
  },
  // {
  //   title: 'Летучий корабль',    
  //   duration: '17:44',
  //   video: '/videos/cartoons/flying-ship.mp4',
  //   thumbnail: '/thumbnails/flying-ship.jpg',
  // },
  // {
  //   title: 'Голубой щенок',
  //   duration: '19:09',
  //   video: '/videos/cartoons/goluboi-shenok.mp4',
  //   thumbnail: '/thumbnails/goluboi-shenok.jpg',
  // },
  // {
  //   title: 'Бонифаций',
  //   duration: '19:37',
  //   video: '/videos/cartoons/bonifacy.mp4',
  //   thumbnail: '/thumbnails/bonifacy.jpg',
  // },
  // {
  //   title: 'Лошарик',
  //   duration: '09:41',
  //   video: '/videos/cartoons/losharic.mp4',
  //   thumbnail: '/thumbnails/losharic.jpg',
  // },
  // {
  //   title: 'Пластилиновая ворона',
  //   duration: '08:55',
  //   video: '/videos/cartoons/plastilinivaya-vorona.mp4',
  //   thumbnail: '/thumbnails/plastilinivaya-vorona.jpg',
  // },
  // {
  //   title: 'Заколдованный мальчик',
  //   duration: '42:51',
  //   video: '/videos/cartoons/nils.mp4',
  //   thumbnail: '/thumbnails/nils.jpg',
  // },
].map((el) => ({
  ...el,
  category: 'Бременские',
  categoryId: 'bremenskie',
}));