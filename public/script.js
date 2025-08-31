document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedbackForm');
  const popup = document.getElementById('popup');
  const popupClose = document.getElementById('popupClose');
  const popupTitle = document.getElementById('popupTitle');
  const popupMsg = document.getElementById('popupMsg');
  const submitBtn = document.getElementById('submitBtn');
  const countEl = document.getElementById('count');

  async function updateCount(){
    try {
      const r = await fetch('/api/feedbacks');
      if (!r.ok) return;
      const arr = await r.json();
      countEl.textContent = arr.length;
    } catch (e) {
      countEl.textContent = '—';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim()
    };

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        popupTitle.textContent = '✅ Sent';
        popupMsg.textContent = data.message || 'Thanks — your feedback was saved.';
        popup.style.display = 'flex';
        form.reset();
        updateCount();
      } else {
        popupTitle.textContent = '⚠️ Error';
        popupMsg.textContent = (data && data.error) ? data.error : (data && data.message) ? data.message : 'Something went wrong.';
        popup.style.display = 'flex';
      }
    } catch (err) {
      console.error(err);
      popupTitle.textContent = '⚠️ Network Error';
      popupMsg.textContent = 'Could not reach the server. Is it running?';
      popup.style.display = 'flex';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Feedback';
    }
  });

  popupClose.addEventListener('click', () => {
    popup.style.display = 'none';
  });

  updateCount();
});
