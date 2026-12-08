// Only this preview page uses a fixture. The installation example calls Amigo.
const sampleReviews = [
  ['Саша', 5, 'Сразу видно, какая награда откроется завтра.'],
  ['Дана', 4, 'На телефоне удобно листать отзывы. Хочется ещё фильтр по оценке.'],
  ['Миша', 5, 'Нашёл расписание прямо на странице клуба.'],
  ['Соня', 5, 'Удобно, что все условия видны до участия.'],
  ['Лина', 4, 'Открыл страницу на планшете, карточки хорошо читаются.'],
  ['Ян', 5, 'Забрал первую награду в один клик.'],
  ['Алиса', 5, 'Таймер показывает, когда заходить снова.'],
].map(([name, rating, body], i) => ({
  id: 'example-' + (i + 1), name, rating, body, avatar: '', date: Date.UTC(2026, 10, 20 - i),
}));

const fetchResource = window.fetch.bind(window);
window.fetch = (input, options) => {
  const url = new URL(input instanceof Request ? input.url : input, location.href);
  if (url.origin === 'https://reviews-preview.invalid' && url.pathname === '/api/public/reviews') {
    return Promise.resolve(Response.json({
      siteId: 'example-reviews',
      reviews: sampleReviews,
      aggregate: { count: sampleReviews.length, avg: sampleReviews.reduce((sum, r) => sum + r.rating, 0) / sampleReviews.length },
      nextCursor: null,
    }));
  }
  return fetchResource(input, options);
};
