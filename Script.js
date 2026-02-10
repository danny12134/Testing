import { photoList } from "./imagesData.js";

function pickRandom(array, count) {
    const result = [];
    const usedIndexes = new Set();

    while (result.length < count && usedIndexes.size < array.length) {
        const index = Math.floor(Math.random() * array.length);
        if (!usedIndexes.has(index)) {
            usedIndexes.add(index);
            result.push(array[index]);
        }
    }

    return result;
}

function renderGallery(images) {
    const container = document.querySelector("#gallery");
    container.textContent = "";

    images.forEach(src => {
        const image = document.createElement("img");
        image.src = src;
        image.alt = "Random image";
        container.appendChild(image);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const selectedImages = pickRandom(photoList, 3);
    renderGallery(selectedImages);
});
