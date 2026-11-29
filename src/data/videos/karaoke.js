export const karaoke = [    
    {    
        title: 'ABBA - Soldiers',
        duration: '04:41',
        video: '/videos/karaoke/abba-soldiers.mp4',
        thumbnail: '/thumbnails/abba-soldiers.jpg',
    },
    {    
        title: 'ABBA - The Winner Takes It All',
        duration: '05:29',
        video: '/videos/karaoke/abba-the-winner-takes-it-all.mp4',
        thumbnail: '/thumbnails/abba-the-winner-takes-it-all.jpg',
    },
    {    
        title: 'Louis Armstrong - Go Down Moses',
        duration: '03:59',
        video: '/videos/karaoke/armstrong-go-down-moses.mp4',
        thumbnail: '/thumbnails/armstrong-go-down-moses.jpg',
    },
    {    
        title: 'Adriano Celentano - Soli',
        duration: '04:13',
        video: '/videos/karaoke/celentano-soli.mp4',
        thumbnail: '/thumbnails/celentano-soli.jpg',
    },
    {

        title: 'Joe Dassin - Ma Musique',
        duration: '03:44',
        video: '/videos/karaoke/dassin-ma-musique.mp4',
        thumbnail: '/thumbnails/dassin-ma-musique.jpg',
    },
    {
        title: 'Celin Dion - My Heart Will Go On',
        duration: '04:44',
        video: '/videos/karaoke/dion-my-heart-will-go-on.mp4',
        thumbnail: '/thumbnails/dion-my-heart-will-go-on.jpg',
    },
    {
        title: 'Eagles - California',
        duration: '05:01',
        video: '/videos/karaoke/eagles-california.mp4',
        thumbnail: '/thumbnails/eagles-california.jpg',
    },
    {
        title: 'Europe - The Final Countdown',
        duration: '05:17',
        video: '/videos/karaoke/europe-final-countdown.mp4',
        thumbnail: '/thumbnails/europe-final-countdown.jpg',
    },
    {
        title: 'Kaoma - Lambada',
        duration: '03:29',
        video: '/videos/karaoke/kaoma-lambada.mp4',
        thumbnail: '/thumbnails/kaoma-lambada.jpg',
    },
    {
        title: 'Вдоль да по речке',
        duration: '01:55',
        video: '/videos/karaoke/kazanka.mp4',
        thumbnail: '/thumbnails/kazanka.jpg',
    },
    {
        title: 'Ricche e Povery - Medley',
        duration: '06:21',
        video: '/videos/karaoke/ricche-povery-medley.mp4',
        thumbnail: '/thumbnails/ricche-povery-medley.jpg',
    },
    {
        title: 'Scorpions - Wind Of Change',
        duration: '05:20',
        video: '/videos/karaoke/scorpions-wind-of-change.mp4',
        thumbnail: '/thumbnails/scorpions-wind-of-change.jpg',
    },
    {
        title: 'Barbara Streisend - Woman In Love',
        duration: '04:29',
        video: '/videos/karaoke/streisend-woman-in-love.mp4',
        thumbnail: '/thumbnails/streisend-woman-in-love.jpg',
    },
    {
        title: 'Village People - YMCA',
        duration: '03:54',
        video: '/videos/karaoke/village-people-ymca.mp4',
        thumbnail: '/thumbnails/village-people-ymca.jpg',
    },
    {
        title: 'Караоке из советских кинофильмов. Часть 1',
        duration: '02:15:14',
        video: '/videos/karaoke/karaoke-kino1.webm',
        thumbnail: '/thumbnails/karaoke-kino1.jpg',
    },
    {
        title: 'Караоке из советских кинофильмов. Часть 2',
        duration: '02:29:13',
        video: '/videos/karaoke/karaoke-kino2.webm',
        thumbnail: '/thumbnails/karaoke-kino2.jpg',
    },
].map((el) => ({
    ...el,
    category: 'Караоке',
    categoryId: 'karaoke',
}));