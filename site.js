const analytics = document.querySelector('#analytics');
const preference = 'allow-clarity';

function loadAnalytics() {
  const script = document.createElement('script');
  script.src = 'https://www.clarity.ms/tag/wk4b1orqoj';
  document.head.append(script);
}

try {
  analytics.checked = localStorage.getItem(preference) === 'yes';
  analytics.parentElement.hidden = false;
  if (analytics.checked) loadAnalytics();
} catch {
  // Without storage, keep the optional analytics control hidden and tracking off.
}

analytics.addEventListener('change', () => {
  try {
    localStorage.setItem(preference, analytics.checked ? 'yes' : 'no');
  } catch {
    analytics.checked = !analytics.checked;
    analytics.parentElement.insertAdjacentText('afterend', ' Could not save this choice. Check your browser storage settings.');
    return;
  }
  if (analytics.checked) loadAnalytics();
  else location.reload();
});
