(() => {
  const form = document.getElementById('setup-form');
  const subjectInput = document.getElementById('subject');
  const minutesInput = document.getElementById('minutes');
  const secondsInput = document.getElementById('seconds');
  const errSubject = document.getElementById('err-subject');
  const errTime = document.getElementById('err-time');

  function clearErrors() {
    errSubject.classList.remove('visible');
    errTime.classList.remove('visible');
  }

  function validate() {
    let ok = true;

    const subject = subjectInput.value.trim();
    if (!subject) {
      errSubject.classList.add('visible');
      ok = false;
    }

    const minutes = parseInt(minutesInput.value || '0', 10);
    const seconds = parseInt(secondsInput.value || '0', 10);

    if (
      isNaN(minutes) || isNaN(seconds) ||
      minutes < 0 || seconds < 0 || seconds > 59 ||
      minutes * 60 + seconds <= 0
    ) {
      errTime.classList.add('visible');
      ok = false;
    }

    return ok ? { subject, minutes, seconds } : null;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const data = validate();
    if (!data) return;

    const params = new URLSearchParams({
      subject: data.subject,
      minutes: String(data.minutes),
      seconds: String(data.seconds),
    });

    location.href = `timer.html?${params.toString()}`;
  });

  // Clamp seconds to 0–59 on blur
  secondsInput.addEventListener('blur', () => {
    let v = parseInt(secondsInput.value, 10);
    if (isNaN(v) || v < 0) v = 0;
    if (v > 59) v = 59;
    secondsInput.value = v;
  });
})();
