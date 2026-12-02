(() => {
  const input = document.querySelector('#lesson-search');
  if (input) {
    const cards = [...document.querySelectorAll('.lesson-card[data-group]')];
    const buttons = [...document.querySelectorAll('.filters button')];
    let group = 'all';
    function filter() {
      const query = input.value.trim().toLowerCase();
      let count = 0;
      for (const card of cards) {
        card.hidden = (group !== 'all' && card.dataset.group !== group) || !card.textContent.toLowerCase().includes(query);
        if (!card.hidden) count++;
      }
      document.querySelector('#lesson-count').textContent = count + ' 节课程';
      document.querySelector('#no-lessons').hidden = count !== 0;
    }
    input.addEventListener('input', filter);
    for (const button of buttons) button.addEventListener('click', () => {
      group = button.dataset.group;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      filter();
    });
    filter();
  }
  const video = document.querySelector('#sourceVideo');
  if (!video) return;
  const picker = document.querySelector('#recording-file');
  const status = document.querySelector('#playback-status');
  let target = null, url = '', filename = '';
  const stamp = time => Math.floor(time / 60) + ':' + String(Math.floor(time % 60)).padStart(2, '0');
  function seek() {
    if (target === null || !video.readyState) return;
    video.currentTime = Math.min(target, video.duration);
    status.textContent = filename + ' · 已定位 ' + stamp(target);
    target = null;
  }
  for (const button of document.querySelectorAll('[data-time]')) {
    button.addEventListener('click', () => {
      target = Number(button.dataset.time);
      if (url && video.readyState) seek();
      else status.textContent = '已选 ' + stamp(target) + '。打开「' + video.dataset.name + '」后将跳到这里。';
      picker.closest('section').scrollIntoView({block:'start'});
    });
  }
  picker.addEventListener('change', () => {
    const file = picker.files[0];
    if (!file) return;
    video.pause();
    if (url) URL.revokeObjectURL(url);
    filename = file.name;
    url = URL.createObjectURL(file);
    video.src = url;
    status.textContent = '正在读取 ' + filename;
  });
  video.addEventListener('loadedmetadata', () => {
    if (Math.abs(video.duration - Number(video.dataset.seconds)) > 2) {
      status.textContent = '这段录像的时长与本课不符，请重新选择「' + video.dataset.name + '」。';
      video.removeAttribute('src'); video.load(); URL.revokeObjectURL(url); url = ''; picker.value = ''; return;
    }
    status.textContent = filename + ' · 可以播放或选择时间点。';
    seek();
  });
  video.addEventListener('error', () => { status.textContent = '浏览器无法读取这段录像，请重新选择原片。'; });
})();