import { categories } from './categories';


export function createVideoCatalog(
  ...collections
) {
  const allVideos = collections.flat().map(
    (video, index) => ({
      id: index + 1,
      ...video,
    }),
  );;

  return allVideos.sort(() => Math.random() - 0.5)
}

export function getRecommendations(
  video,
  videos,
) {
  // 1. Видео из той же категории
  const recommendations = videos.filter(
    (item) =>
      item.categoryId === video.categoryId // само видео должно быть тоже в списке, и это облегчает логику getNextVideo()
  );

  recommendations.sort(
    (item, item_next) =>
      item.id - item_next.id
    );

  // 2. Находим текущую категорию
  const currentCategory = categories.find(
    (category) =>
      category.id === video.categoryId,
  );

  if (!currentCategory?.parentId) {
    return recommendations;
  }

  // 3. Находим соседние категории
  const siblingCategoryIds = categories
    .filter(
      (category) =>
        category.parentId ===
          currentCategory.parentId &&
        category.id !== currentCategory.id,
    )
    .map((category) => category.id);

  // 4. Видео из соседних категорий
  const additionalCandidates = videos.filter(
    (item) =>
      siblingCategoryIds.includes(
        item.categoryId,
      ) &&
      item.id !== video.id,
  );

  // 5. Перемешиваем случайным образом
  const shuffled = [
    ...additionalCandidates,
  ].sort(() => Math.random() - 0.5);

    // 6. Добавляем максимум из .env (по умолчанию 10, если переменная не задана)
  const maxRecommendations = Number(import.meta.env.VITE_RECOMMENDATIONS_AMOUNT) || 10;
  const recommendationAdditional = shuffled.slice(0, maxRecommendations);

  return [
    ...recommendations,
    ...recommendationAdditional,
  ];
}

export function getNextVideo(video, recommendations) {
  if (!recommendations?.length) return null;

  const currentIndex = recommendations.findIndex(
    (item) => item.id === video.id
  );

  if (currentIndex === -1) return null;

  const nextVideoId = (currentIndex + 1) % recommendations.length;

  return recommendations[nextVideoId];
}

export function filterVideos(title, videos,) {
  // Если массив пустой или не передан, сразу возвращаем пустой массив
  if (!videos) return []; 
  
  // Приводим поисковый запрос к нижнему регистру один раз
  const searchTitle = (title || '').toLowerCase(); 

  return videos.filter((item) => 
    item?.title?.toLowerCase().includes(searchTitle)
  );
}

export function getAdjacentVideos(
  video,
  sequence,
  direction,
  amount = 3,
) {
  if (!video || !sequence?.length || sequence.length <= 1) {
    return [];
  }

  const currentIndex = sequence.findIndex(
    (item) => item.id === video.id
  );

  if (currentIndex === -1) return [];

  const result = [];

  const count = Math.min(amount, sequence.length - 1);

  for (let i = 1; i <= count; i++) {
    const index =
      (currentIndex + direction * i + sequence.length) %
      sequence.length;

    result.push(sequence[index]);
  }

  return result;
}
