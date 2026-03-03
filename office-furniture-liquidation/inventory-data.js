// ReSpace - Inventory data (shared between inventory page and admin)

function getPlaceholderImage(category, id) {
    const cat = category.charAt(0).toUpperCase() + category.slice(1);
    return 'https://placehold.co/400x300/2b6777/ffffff?text=' + encodeURIComponent(cat) + '&font=inter';
}

const DEFAULT_INVENTORY = [
    { id: '1', category: 'desks', condition: 'excellent', name: 'Executive L-Shaped Desk', description: 'Solid oak, 72" x 72", includes file drawer. Excellent condition.', price: '349', images: [getPlaceholderImage('desks', '1')] },
    { id: '2', category: 'desks', condition: 'good', name: 'Standard Office Desk', description: 'Laminate, 60" x 30", keyboard tray. Good condition.', price: '149', images: [getPlaceholderImage('desks', '2')] },
    { id: '3', category: 'desks', condition: 'excellent', name: 'Standing Desk', description: 'Electric height adjustable, 48" x 24". Like new.', price: '299', images: [getPlaceholderImage('desks', '3')] },
    { id: '4', category: 'chairs', condition: 'excellent', name: 'Ergonomic Mesh Chair', description: 'High-back, lumbar support, armrests. Excellent condition.', price: '179', images: [getPlaceholderImage('chairs', '4')] },
    { id: '5', category: 'chairs', condition: 'good', name: 'Executive Leather Chair', description: 'Black leather, tufted back. Good condition, minor wear.', price: '249', images: [getPlaceholderImage('chairs', '5')] },
    { id: '6', category: 'chairs', condition: 'excellent', name: 'Conference Room Chair', description: 'Set of 8, fabric upholstery. Excellent condition.', price: '89 ea.', images: [getPlaceholderImage('chairs', '6')] },
    { id: '7', category: 'chairs', condition: 'fair', name: 'Task Chair', description: 'Basic office chair, adjustable height. Fair condition.', price: '49', images: [getPlaceholderImage('chairs', '7')] },
    { id: '8', category: 'tables', condition: 'excellent', name: 'Conference Table', description: 'Mahogany, 12\' x 4\', seats 12. Excellent condition.', price: '1199', images: [getPlaceholderImage('tables', '8')] },
    { id: '9', category: 'tables', condition: 'good', name: 'Training Table', description: 'Rectangular, 6\' x 2.5\', laminate. Good condition.', price: '199', images: [getPlaceholderImage('tables', '9')] },
    { id: '10', category: 'tables', condition: 'excellent', name: 'Reception Desk', description: 'Curved front, 8\' wide, includes storage. Excellent.', price: '599', images: [getPlaceholderImage('tables', '10')] },
    { id: '11', category: 'cubicles', condition: 'good', name: '6x6 Workstation', description: 'Fabric panels, includes work surface. Good condition.', price: '249', images: [getPlaceholderImage('cubicles', '11')] },
    { id: '12', category: 'cubicles', condition: 'excellent', name: '8x8 Executive Cube', description: 'Full-height panels, overhead storage. Excellent.', price: '449', images: [getPlaceholderImage('cubicles', '12')] },
    { id: '13', category: 'cubicles', condition: 'fair', name: 'Cubicle Panel Set', description: '10 panels, 5\' height. Fair condition, as-is.', price: '99', images: [getPlaceholderImage('cubicles', '13')] },
    { id: '14', category: 'storage', condition: 'good', name: 'Lateral File Cabinet', description: '4-drawer, letter size, locking. Good condition.', price: '149', images: [getPlaceholderImage('storage', '14')] },
    { id: '15', category: 'storage', condition: 'excellent', name: 'Bookcase / Shelving', description: '5-shelf, 72" tall, wood laminate. Excellent.', price: '79', images: [getPlaceholderImage('storage', '15')] },
    { id: '16', category: 'other', condition: 'good', name: 'Whiteboard', description: '4\' x 3\', wall-mounted, includes markers. Good.', price: '49', images: [getPlaceholderImage('other', '16')] }
];

function getInventory() {
    try {
        const stored = localStorage.getItem('respace_inventory');
        if (stored) {
            const items = JSON.parse(stored);
            items.forEach(function(item) {
                if (!item.images || item.images.length === 0) {
                    item.images = [getPlaceholderImage(item.category, item.id)];
                }
                if (item.hidden === undefined) item.hidden = false;
            });
            return items;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
}

function saveInventory(items) {
    localStorage.setItem('respace_inventory', JSON.stringify(items));
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
