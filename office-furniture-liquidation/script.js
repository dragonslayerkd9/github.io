// ReSpace - Scripts

document.addEventListener('DOMContentLoaded', function() {
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your inquiry! We will respond within 24 hours.');
            contactForm.reset();
        });
    }

    // Inventory filtering (buy.html)
    const categoryFilter = document.getElementById('category-filter');
    const conditionFilter = document.getElementById('condition-filter');
    const inventoryCards = document.querySelectorAll('.inventory-card-full');

    function filterInventory() {
        const category = categoryFilter ? categoryFilter.value : 'all';
        const condition = conditionFilter ? conditionFilter.value : 'all';

        inventoryCards.forEach(function(card) {
            const cardCategory = card.getAttribute('data-category');
            const cardCondition = card.getAttribute('data-condition');

            const categoryMatch = category === 'all' || cardCategory === category;
            const conditionMatch = condition === 'all' || cardCondition === condition;

            if (categoryMatch && conditionMatch) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterInventory);
    }
    if (conditionFilter) {
        conditionFilter.addEventListener('change', filterInventory);
    }
});
