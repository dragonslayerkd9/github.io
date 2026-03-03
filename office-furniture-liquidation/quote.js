// ReSpace - Auto Quote Generator

document.addEventListener('DOMContentLoaded', function() {
    const quoteForm = document.getElementById('quote-form');
    const quoteResult = document.getElementById('quote-result');
    const quoteAmount = document.getElementById('quote-amount');
    const quoteDetails = document.getElementById('quote-details');

    if (!quoteForm || !quoteResult) return;

    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const sqft = parseInt(document.getElementById('sqft').value, 10);
        const address = document.getElementById('address').value.trim();

        if (!sqft || sqft < 100) {
            alert('Please enter a valid square footage (minimum 100 sq ft).');
            return;
        }

        if (!address || address.length < 5) {
            alert('Please enter a valid address.');
            return;
        }

        // Quote calculation - removal service
        // We're doing them a favor by removing furniture. Covers labor, transport, minimal margin.
        // Profit comes from reselling. Base: ~$0.40 per sq ft.
        const baseRate = 0.4;
        const baseEstimate = sqft * baseRate;
        const locationFactor = 0.9 + (address.length % 20) / 100;
        let estimatedOffer = Math.round(baseEstimate * locationFactor);

        // Apply min/max
        estimatedOffer = Math.max(100, Math.min(5000, estimatedOffer));

        // Round to nearest $100 for cleaner display
        estimatedOffer = Math.round(estimatedOffer / 100) * 100;

        // Estimate typical inventory
        const workstations = Math.max(1, Math.round(sqft / 120));
        const chairs = Math.round(workstations * 1.2);
        const desks = workstations;

        // Format currency
        const formattedAmount = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(estimatedOffer);

        quoteAmount.textContent = formattedAmount;

        quoteDetails.innerHTML = `
            <div class="quote-detail-row">
                <strong>Property:</strong> ${address}
            </div>
            <div class="quote-detail-row">
                <strong>Space:</strong> ${sqft.toLocaleString()} sq ft
            </div>
            <div class="quote-detail-row">
                <strong>Estimated inventory:</strong> ~${desks} desks, ~${chairs} chairs, workstations & more
            </div>
        `;

        quoteForm.classList.add('hidden');
        quoteResult.classList.remove('hidden');
        quoteResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
});
