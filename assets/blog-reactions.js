/* Display the public thumbs-up count, when GitHub's API is reachable.
 * Reactions themselves are handled on GitHub, not by this static website. */
(() => {
  const script = document.currentScript;
  const count = document.getElementById('blog-like-count');
  const issue = script && script.dataset.issue;
  if (!count || !issue || !/^\d+$/.test(issue)) return;
  fetch('https://api.github.com/repos/MADONOKOUKI/MADONOKOUKI.github.io/issues/' + issue, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    headers: { Accept: 'application/vnd.github+json' }
  }).then(response => {
    if (!response.ok) throw new Error('GitHub unavailable');
    return response.json();
  }).then(data => {
    const likes = data.reactions && data.reactions['+1'];
    if (Number.isSafeInteger(likes) && likes >= 0) count.textContent = ' · ' + likes;
  }).catch(() => { /* The reaction link still works without a count. */ });
})();
