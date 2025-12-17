import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import {fromLonLat} from 'ol/proj';

// 1. Inisialisasi Peta
const map = new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM()
    })
  ],
  view: new View({
    center: fromLonLat([101.4478, 0.5333]), // Koordinat Pekanbaru (Contoh)
    zoom: 12
  })
});

// ==========================================
//  LOGIKA NAVIGASI SIDEBAR & TEMA
// ==========================================

// --- A. Element Selectors ---
const linkHome = document.getElementById('link-home');
const linkMap = document.getElementById('link-map');
const linkInfo = document.getElementById('link-info');
const btnStart = document.getElementById('btn-start');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

const pageHome = document.getElementById('page-home');
const pageInfo = document.getElementById('page-info');
const body = document.body;

// --- B. Fungsi Helper ---
function resetActiveLinks() {
  linkHome.classList.remove('active');
  linkMap.classList.remove('active');
  linkInfo.classList.remove('active');
}

function hideAllPages() {
  pageHome.classList.add('hidden');
  pageInfo.classList.add('hidden');
}

// --- C. Event Listeners Navigasi ---
linkHome.addEventListener('click', (e) => {
  e.preventDefault();
  resetActiveLinks();
  linkHome.classList.add('active');
  hideAllPages();
  pageHome.classList.remove('hidden');
});

linkMap.addEventListener('click', (e) => {
  e.preventDefault();
  resetActiveLinks();
  linkMap.classList.add('active');
  hideAllPages();
  // Peta terlihat karena overlay disembunyikan
  map.updateSize(); // Penting agar peta merender ulang ukurannya
});

linkInfo.addEventListener('click', (e) => {
  e.preventDefault();
  resetActiveLinks();
  linkInfo.classList.add('active');
  hideAllPages();
  pageInfo.classList.remove('hidden');
});

btnStart.addEventListener('click', () => {
  linkMap.click();
});


// ==========================================
//  LOGIKA DARK/LIGHT THEME
// ==========================================
  
// 1. Cek local storage saat halaman dimuat
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark-theme');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

// 2. Event Listener Tombol Toggle
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

    // Ganti Ikon & Simpan Preferensi
    if (body.classList.contains('dark-theme')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});