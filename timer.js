(() => {
  const params = new URLSearchParams(location.search);
  const subject = params.get('subject') || '';
  const minutes = parseInt(params.get('minutes') || '5', 10);
  const seconds = parseInt(params.get('seconds') || '0', 10);

  const totalSeconds = minutes * 60 + seconds;

  const subjectEl = document.getElementById('subject-text');
  const timeEl = document.getElementById('time-display');
  const scene = document.getElementById('scene');

  subjectEl.textContent = subject;

  let remaining = totalSeconds;
  let timerId = null;

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${pad(m)}:${pad(s)}`;
  }

  function playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const beepCount = 3;
      const beepDuration = 0.18;
      const beepGap = 0.12;

      for (let i = 0; i < beepCount; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.value = 880;

        const start = ctx.currentTime + i * (beepDuration + beepGap);
        const end = start + beepDuration;

        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.6, start + 0.01);
        gain.gain.linearRampToValueAtTime(0, end);

        osc.start(start);
        osc.stop(end + 0.05);
      }
    } catch (e) {
      // Web Audio not available — silent fail
    }
  }

  function onDone() {
    timeEl.textContent = '00:00';
    scene.classList.add('done');
    playBeep();
  }

  function tick() {
    timeEl.textContent = formatTime(remaining);

    if (remaining <= 0) {
      clearInterval(timerId);
      onDone();
      return;
    }
    remaining--;
  }

  if (totalSeconds <= 0) {
    onDone();
  } else {
    tick(); // immediate first render
    timerId = setInterval(tick, 1000);
  }
})();
