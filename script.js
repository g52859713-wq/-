console.log('Скрипт загружен');

document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('btnClick');
    btn.addEventListener('click', function() {
        alert('Привет! 👋');
    });
});