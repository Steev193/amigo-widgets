// Only this preview page uses a fixture. The installation example calls Amigo.
const sampleReviews = [
  ['Sasha', 5, 'I can see at a glance which reward unlocks tomorrow.'],
  ['Dana', 4, 'Reviews are easy to browse on my phone. A filter for star ratings would help.'],
  ['Misha', 5, 'I found the schedule right on the club page.'],
  ['Sonya', 5, 'I like being able to read the rules before joining.'],
  ['Lina', 4, 'The cards are easy to read on my tablet.'],
  ['Jan', 5, 'I claimed my first reward in one click.'],
  ['Alice', 5, 'The timer tells me when to come back.'],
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
