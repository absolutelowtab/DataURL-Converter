const fileInput = document.getElementById('fileInput');
const resultDiv = document.getElementById('result');
const lengthSpan = document.getElementById('length');
const statusSpan = document.getElementById('status');
const previewImg = document.getElementById('preview');
const dataUrlPreview = document.getElementById('dataUrlPreview');

// Обработчик выбора файла
fileInput.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        convertToDataURL(file);
    }
});

// Обработчик перетаскивания файлов
document.addEventListener('dragover', function (e) {
    e.preventDefault();
});

document.addEventListener('drop', function (e) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        fileInput.files = e.dataTransfer.files;
        convertToDataURL(file);
    }
});

function convertToDataURL(file) {
    const reader = new FileReader();

    reader.onload = function (e) {
        const dataURL = e.target.result;

        // Показываем результат
        resultDiv.style.display = 'block';
        lengthSpan.textContent = dataURL.length;

        // Показываем превью
        previewImg.src = dataURL;
        previewImg.style.display = 'block';

        // Показываем первые символы
        dataUrlPreview.value = dataURL.substring(0, 200) + '...';

        // Сохраняем DataURL в глобальной переменной для копирования/скачивания
        window.currentDataURL = dataURL;
    };

    reader.onerror = function () {
        alert('Ошибка при чтении файла');
    };

    reader.readAsDataURL(file);
}

function copyToClipboard() {
    if (window.currentDataURL) {
        navigator.clipboard.writeText(window.currentDataURL)
            .then(() => alert('DataURL скопирован в буфер обмена!'))
            .catch(err => alert('Ошибка копирования: ' + err));
    }
}

function downloadDataURL() {
    if (window.currentDataURL) {
        const blob = new Blob([window.currentDataURL], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dataurl.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}