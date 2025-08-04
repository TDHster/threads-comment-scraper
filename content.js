(async () => {
  const collected = new Set();
  let lastHeight = 0;
  let repeats = 0;

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  function extractVisibleComments() {
    const comments = Array.from(document.querySelectorAll('div'))
      .filter(div => div.innerText && div.innerText.length > 20)
      .map(div => div.innerText.trim());
    comments.forEach(c => collected.add(c));
  }

  while (repeats < 10) {
    extractVisibleComments();
    window.scrollBy(0, 500);
    await sleep(800);
    const newHeight = document.body.scrollHeight;
    if (newHeight === lastHeight) {
      repeats++;
    } else {
      repeats = 0;
      lastHeight = newHeight;
    }
  }

  const text = Array.from(collected).join('\n\n---\n\n');
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'threads_comments.txt';
  a.click();
})();
