import { music } from "./videos/music";

export const categories = [
  // Главная
  {
    id: 'all',
    title: 'Главная',
    icon: '🏠',
    type: 'main',
    parentId: null,
  },  

  // =========================
  // МУЛЬТИКИ
  // =========================

  {
    id: 'cartoons',
    title: 'Мультики',
    icon: '📺',
    type: 'cartoon',
    parentId: null,
  },

  {
    id: 'bremenskie',
    title: 'Бременские',
    icon: '🎸',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: '38-parrots',
    title: '38 попугаев',
    icon: '🦜',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'leopold',
    title: 'Леопольд',
    icon: '🐱',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'katerok',
    title: 'Катерок',
    icon: '⛵',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'prostokvashino',
    title: 'Простоквашино',
    icon: '🏡',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'cheburashka',
    title: 'Чебурашка',
    icon: '🧸',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'winnie-the-pooh',
    title: 'Винни Пух',
    icon: '🍯',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'smeshariki',
    title: 'Смешарики',
    icon: '🐰',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'umka',
    title: 'Умка',
    icon: '🐻‍❄️',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'funtik',
    title: 'Фунтик',
    icon: '🐷',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'karusel',
    title: 'Карусель',
    icon: '🎠',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'masha-and-bear',
    title: 'Маша и Медведь',
    icon: '👧',
    type: 'cartoon',
    parentId: 'cartoons',
  },  
  {
    id: 'sashin',
    title: 'Коллекция',
    icon: '😍',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  // Мультики → Сказки
  {
    id: 'cartoon-fairy-tales',
    title: 'Сказки',
    icon: '🧙',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'pushkin',
    title: 'Пушкин',
    icon: '📖',
    type: 'cartoon',
    parentId: 'cartoon-fairy-tales',
  },

  {
    id: 'chukovsky',
    title: 'Чуковский',
    icon: '📚',
    type: 'cartoon',
    parentId: 'cartoon-fairy-tales',
  },

  {
    id: 'luntik',
    title: 'Лунтик',
    icon: '🟣',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  // Мультики → Приключения
  {
    id: 'cartoon-adventures',
    title: 'Приключения',
    icon: '🚀',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'dunno',
    title: 'Незнайка',
    icon: '🎩',
    type: 'cartoon',
    parentId: 'cartoon-adventures',
  },

  {
    id: 'treasure-island',
    title: 'Остров сокровищ',
    icon: '🏴‍☠️',
    type: 'cartoon',
    parentId: 'cartoon-adventures',
  },

  // Мультики → Фэнтези
  {
    id: 'fantasy',
    title: 'Фэнтези',
    icon: '🧙‍♂️',
    type: 'cartoon',
    parentId: 'cartoons',
  },

  {
    id: 'avatar',
    title: 'Аватар',
    icon: '🌊',
    type: 'cartoon',
    parentId: 'fantasy',
  },

  {
    id: 'alice',
    title: 'Алиса',
    icon: '🐇',
    type: 'cartoon',
    parentId: 'fantasy',
  },

  // Познавательные  
  {
    id: 'educationals',
    title: 'Познавательные',
    icon: '📚',
    type: 'educational',
    parentId: null,
  },

  {
    id: 'abvgdeyka',
    title: 'Абвгдейка',
    icon: '🔤',
    type: 'educational',
    parentId: 'educationals',
  },

  {
    id: 'sesame-street',
    title: 'Улица Сезам',
    icon: '🏠',
    type: 'educational',
    parentId: 'educationals',
  },

  {
    id: 'mickey-mouse',
    title: 'Mickey Mouse',
    icon: '🐭',
    type: 'educational',
    parentId: 'educationals',
  },

  {
    id: 'want-to-know',
    title: 'Хочу всё знать',
    icon: '🧐',
    type: 'educational',
    parentId: 'educationals',
  },

  // =========================
  // КИНО
  // =========================

  {
    id: 'movies',
    title: 'Кино',
    icon: '🎞️',
    type: 'movie',
    parentId: null,
  },

  {
    id: 'kids-movie-fairy-tales',
    title: 'Сказки',
    icon: '🧙',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'kids-movie-adventures',
    title: 'Приключения',
    icon: '🚂',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'nature',
    title: 'Природа',
    icon: '🌿',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'melodramas',
    title: 'Мелодрамы',
    icon: '💖',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'adventures',
    title: 'Остросюжетное',
    icon: '🤠',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'comedies',
    title: 'Комедии',
    icon: '🤡',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'fantasy-film',
    title: 'Фэнтези',
    icon: '🐉',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'musicals',
    title: 'Мюзиклы',
    icon: '🎩',
    type: 'movie',
    parentId: 'movies',
  },

  {
    id: 'series',
    title: 'Сериалы',
    icon: '📺',
    type: 'movie',
    parentId: 'movies',
  },
  
  // =========================
  // МУЗЫКА
  // =========================

  {
    id: 'music',
    title: 'Музыка',
    icon: '🎵',
    type: 'music',
    parentId: null,
  },

  {
    id: 'karaoke',
    title: 'Караоке',
    icon: '🎤',
    type: 'karaoke',
    parentId: null,
  },

  // =========================
  // МОЁ
  // =========================

  {
    id: 'my',
    title: 'Моё',
    icon: '❤️',
    type: 'my',
    parentId: null,
  },
];
