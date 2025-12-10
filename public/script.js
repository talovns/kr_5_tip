const lengthInput = document.getElementById('length');
const generateBtn = document.getElementById('generateBtn');
const resultDiv = document.getElementById('result');

generateBtn.addEventListener('click', async () => {
  const length = lengthInput.value || 10;

  try {
    const res = await fetch(
      `/api/nicknames/generate?length=${encodeURIComponent(length)}`
    );
    const data = await res.json();

    if (data.nickname) {
      resultDiv.textContent = data.nickname;
    } else {
      resultDiv.textContent = 'Ошибка при генерации никнейма';
    }
  } catch (err) {
    console.error(err);
    resultDiv.textContent = 'Ошибка сети';
  }
});
