document.querySelectorAll('.container-categories').forEach(container => {
    const cards = container.querySelectorAll('.card-category');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const isActive = card.classList.contains('active');

            cards.forEach(c => c.classList.remove('active'));

            if (!isActive) {
                container.classList.remove('has-active');
            } else {
                card.classList.add('active');
                container.classList.add('has-active');
            }
        });
    });
});