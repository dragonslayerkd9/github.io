// ReSpace - Furnish Quote Calculator & Custom Package Builder

document.addEventListener('DOMContentLoaded', function() {
    // Furnish quote calculator
    const furnishForm = document.getElementById('furnish-quote-form');
    const furnishResult = document.getElementById('furnish-quote-result');
    const furnishAmount = document.getElementById('furnish-quote-amount');
    const furnishDetails = document.getElementById('furnish-quote-details');

    if (furnishForm) {
        furnishForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const location = document.getElementById('furnish-location').value.trim();
            const sqft = parseInt(document.getElementById('furnish-sqft').value, 10);
            const quality = document.getElementById('furnish-quality').value;

            if (!sqft || sqft < 100) {
                alert('Please enter valid square footage (minimum 100 sq ft).');
                return;
            }

            if (!location) {
                alert('Please enter your location.');
                return;
            }

            // Base rate per sq ft (cost to furnish)
            const baseRates = { fair: 12, good: 18, excellent: 28 };
            const baseRate = baseRates[quality] || 18;
            let estimate = sqft * baseRate;

            // Location modifier (longer addresses = slight variance for demo)
            const locationFactor = 0.95 + (location.length % 15) / 100;
            estimate = Math.round(estimate * locationFactor);

            estimate = Math.max(1500, Math.min(500000, estimate));
            estimate = Math.round(estimate / 100) * 100;

            const workstations = Math.max(1, Math.round(sqft / 120));
            const chairs = Math.round(workstations * 1.2);

            furnishAmount.textContent = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0
            }).format(estimate);

            furnishDetails.innerHTML = `
                <div class="quote-detail-row"><strong>Location:</strong> ${location}</div>
                <div class="quote-detail-row"><strong>Space:</strong> ${sqft.toLocaleString()} sq ft</div>
                <div class="quote-detail-row"><strong>Quality:</strong> ${quality.charAt(0).toUpperCase() + quality.slice(1)}</div>
                <div class="quote-detail-row"><strong>Est. workstations:</strong> ~${workstations} desks, ~${chairs} chairs</div>
            `;

            furnishForm.classList.add('hidden');
            furnishResult.classList.remove('hidden');
            furnishResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }

    // Custom package builder
    const ITEM_CONFIG = {
        desks: { price: 200, label: 'Desks' },
        chairs: { price: 120, label: 'Chairs' },
        tables: { price: 600, label: 'Conference Tables' },
        cubicles: { price: 300, label: 'Cubicles' },
        storage: { price: 100, label: 'Storage' }
    };
    const ITEM_IDS = Object.keys(ITEM_CONFIG);
    const MAX_QTY = 999;

    function clampQty(val) {
        const n = parseInt(val, 10);
        if (isNaN(n) || n < 0) return 0;
        return Math.min(n, MAX_QTY);
    }

    function formatCurrency(n) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(n);
    }

    function updateCustomTotal() {
        let total = 0;
        const items = [];

        ITEM_IDS.forEach(function(itemId) {
            const input = document.getElementById('qty-' + itemId);
            if (!input) return;
            const qty = clampQty(input.value);
            input.value = qty;
            const cfg = ITEM_CONFIG[itemId];
            const lineTotal = qty * cfg.price;
            total += lineTotal;
            if (qty > 0) {
                items.push({ id: itemId, label: cfg.label, qty: qty, price: cfg.price, lineTotal: lineTotal });
            }
        });

        const totalEl = document.getElementById('custom-package-total');
        if (totalEl) totalEl.textContent = formatCurrency(total);

        const summaryEl = document.getElementById('custom-package-summary');
        if (summaryEl) {
            if (items.length === 0) {
                summaryEl.innerHTML = '';
                summaryEl.classList.remove('has-items');
            } else {
                summaryEl.classList.add('has-items');
                summaryEl.innerHTML = '<div class="package-summary-title">Your selection</div>' +
                    items.map(function(i) {
                        return '<div class="package-summary-row"><span>' + i.qty + ' × ' + i.label + '</span><span>' + formatCurrency(i.lineTotal) + '</span></div>';
                    }).join('');
            }
        }

        const quoteBtn = document.getElementById('custom-quote-btn');
        if (quoteBtn) {
            quoteBtn.href = total > 0 ? 'sell.html#contact' : '#';
            quoteBtn.setAttribute('aria-disabled', total === 0 ? 'true' : 'false');
            quoteBtn.classList.toggle('btn-disabled', total === 0);
        }
    }

    function changeQty(itemId, delta) {
        const input = document.getElementById('qty-' + itemId);
        if (!input) return;
        let val = clampQty(input.value) + delta;
        input.value = Math.max(0, Math.min(MAX_QTY, val));
        updateCustomTotal();
    }

    document.querySelectorAll('.qty-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const item = this.getAttribute('data-item');
            const dir = this.getAttribute('data-dir');
            if (dir === '+') changeQty(item, 1);
            else if (dir === '-') changeQty(item, -1);
        });
        btn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    ITEM_IDS.forEach(function(itemId) {
        const input = document.getElementById('qty-' + itemId);
        if (!input) return;
        input.addEventListener('input', function() {
            updateCustomTotal();
        });
        input.addEventListener('blur', function() {
            const val = clampQty(this.value);
            this.value = val;
            updateCustomTotal();
        });
        input.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowUp') { e.preventDefault(); changeQty(itemId, 1); }
            else if (e.key === 'ArrowDown') { e.preventDefault(); changeQty(itemId, -1); }
        });
    });

    updateCustomTotal();
});
