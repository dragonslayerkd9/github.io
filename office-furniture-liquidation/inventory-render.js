// ReSpace - Render inventory from data

function getItemImage(item) {
    if (item.images && item.images.length > 0) {
        return item.images[0];
    }
    return getPlaceholderImage(item.category, item.id);
}

function openGallery(item) {
    const modal = document.getElementById('gallery-modal');
    const img = document.getElementById('gallery-img');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const closeBtn = document.getElementById('gallery-close');
    const caption = document.getElementById('gallery-caption');
    const imgCounter = document.getElementById('gallery-counter');

    const imgs = item.images && item.images.length > 0 ? item.images : [getPlaceholderImage(item.category, item.id)];
    let imgIndex = 0;

    function show() {
        img.src = imgs[imgIndex];
        caption.textContent = item.name;
        imgCounter.textContent = imgs.length > 1 ? 'Image ' + (imgIndex + 1) + ' / ' + imgs.length : '';
        prevBtn.style.display = imgs.length > 1 ? 'flex' : 'none';
        nextBtn.style.display = prevBtn.style.display;
    }

    prevBtn.onclick = function() {
        if (imgIndex > 0) {
            imgIndex--;
            show();
        }
    };

    nextBtn.onclick = function() {
        if (imgIndex < imgs.length - 1) {
            imgIndex++;
            show();
        }
    };

    closeBtn.onclick = function() {
        modal.classList.remove('gallery-open');
    };

    modal.onclick = function(e) {
        if (e.target === modal) modal.classList.remove('gallery-open');
    };

    document.addEventListener('keydown', function keyHandler(e) {
        if (e.key === 'Escape') {
            modal.classList.remove('gallery-open');
            document.removeEventListener('keydown', keyHandler);
        }
    });

    show();
    modal.classList.add('gallery-open');
}

function renderInventory(filterCategory, filterCondition) {
    const items = getInventory();
    const container = document.getElementById('inventory-container');
    if (!container) return;

    const filtered = items.filter(function(item) {
        if (item.hidden) return false;
        const catMatch = !filterCategory || filterCategory === 'all' || item.category === filterCategory;
        const condMatch = !filterCondition || filterCondition === 'all' || item.condition === filterCondition;
        return catMatch && condMatch;
    });

    container.innerHTML = filtered.map(function(item, index) {
        const priceDisplay = item.price.startsWith('$') ? item.price : '$' + item.price;
        const catLabel = item.category.charAt(0).toUpperCase() + item.category.slice(1);
        const imgSrc = getItemImage(item);
        const fallback = getPlaceholderImage(item.category, item.id);
        return `
            <article class="inventory-card-full" data-category="${item.category}" data-condition="${item.condition}">
                <div class="inventory-image-wrap" data-index="${index}">
                    <img src="${imgSrc}" alt="${item.name}" class="inventory-card-img" loading="lazy" data-fallback="${fallback}" onerror="this.src=this.getAttribute('data-fallback')">
                    <span class="inventory-view-gallery">View</span>
                </div>
                <div class="inventory-info-full">
                    <span class="category-tag">${catLabel}</span>
                    <h3>${item.name}</h3>
                    <p>${item.description || ''}</p>
                    <div class="inventory-meta">
                        <span class="condition ${item.condition}">${item.condition.charAt(0).toUpperCase() + item.condition.slice(1)}</span>
                        <span class="price">${priceDisplay}</span>
                    </div>
                    <a href="sell.html#contact" class="btn btn-small">Inquire</a>
                </div>
            </article>
        `;
    }).join('');

    container.querySelectorAll('.inventory-image-wrap').forEach(function(wrap, i) {
        wrap.addEventListener('click', function(e) {
            e.preventDefault();
            openGallery(filtered[i]);
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const catFilter = document.getElementById('category-filter');
    const condFilter = document.getElementById('condition-filter');

    function update() {
        renderInventory(
            catFilter ? catFilter.value : 'all',
            condFilter ? condFilter.value : 'all'
        );
    }

    update();
    if (catFilter) catFilter.addEventListener('change', update);
    if (condFilter) condFilter.addEventListener('change', update);
});
