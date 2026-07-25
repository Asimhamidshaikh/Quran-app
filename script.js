const surahSelect = document.getElementById('surahSelect');
const quranContainer = document.getElementById('quranContainer');

// 1. Fetch all Surahs for drop-down
async function getSurahList() {
  const response = await fetch('https://api.alquran.cloud/v1/surah');
  const data = await response.json();
  
  data.data.forEach(surah => {
    const option = document.createElement('option');
    option.value = surah.number;
    option.textContent = `${surah.number}. ${surah.englishName} (${surah.name})`;
    surahSelect.appendChild(option);
  });
}

// 2. Fetch verses (Arabic + English + Audio)
async function loadSurah(number) {
  if (!number) return;
  
  quranContainer.innerHTML = '<p style="text-align:center;">Loading Surah...</p>';

  // Fetches 3 editions: Uthmani Arabic, Sahih English, and Alafasy Audio
  const response = await fetch(
    `https://api.alquran.cloud/v1/surah/${number}/editions/quran-uthmani,en.sahih,ar.alafasy`
  );
  const data = await response.json();

  const arabicAyahs = data.data[0].ayahs;
  const englishAyahs = data.data[1].ayahs;
  const audioAyahs = data.data[2].ayahs;

  quranContainer.innerHTML = '';

  arabicAyahs.forEach((ayah, index) => {
    const card = document.createElement('div');
    card.className = 'ayah-card';
    card.innerHTML = `
      <div class="arabic-text">${ayah.text}</div>
      <div class="translation-text">${englishAyahs[index].text}</div>
      <audio controls controlsList="nodownload" preload="none" src="${audioAyahs[index].audio}"></audio>
    `;
    quranContainer.appendChild(card);
  });
}

surahSelect.addEventListener('change', (e) => loadSurah(e.target.value));

getSurahList();

