document.addEventListener('DOMContentLoaded', function() {
    const elementsWithPlus = document.querySelectorAll('.feature-card-img.plus');

    elementsWithPlus.forEach(el => {
        el.addEventListener("click", function() {
            const plusId = this.id;
            const cardNumber = plusId.replace("plus-", "");
            const card = document.getElementById(`card-${cardNumber}`);

            // Находим контейнеры тегов и фото
            const briefContainer = card.querySelector(".features-brief-overview-container");
            const tagsContainer = card.querySelector(".features-tags-container");

            // Переключаем класс show на тегах и фото контейнерах
            briefContainer.classList.toggle('show');
            tagsContainer.classList.toggle('show');

            // Поворачиваем кнопку
            if (briefContainer.classList.contains('show')) {
                this.style.transform = "rotate(45deg)";
            } else {
                this.style.transform = "rotate(0deg)";
            }
        });
    });
});