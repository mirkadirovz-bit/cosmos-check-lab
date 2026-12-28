const versionLabel = document.querySelector('#commit-version');
const versionStatus = document.querySelector('#version-status');

fetch('./version.txt', { cache: 'no-store' })
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.text();
  })
  .then((sha) => {
    const cleanSha = sha.trim();
    versionLabel.textContent = cleanSha || 'версия не записана';
    versionStatus.textContent = cleanSha ? 'SHA получен из опубликованного version.txt' : 'файл версии пуст';
  })
  .catch(() => {
    versionLabel.textContent = 'нет опубликованной версии';
    versionStatus.textContent = 'Откройте после успешного запуска Pages';
  });
