// ReSpace - Admin inventory management

document.addEventListener('DOMContentLoaded', function() {
    if (sessionStorage.getItem('respace_admin') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('logout-btn').addEventListener('click', function(e) {
        e.preventDefault();
        sessionStorage.removeItem('respace_admin');
        window.location.href = 'login.html';
    });

    const addForm = document.getElementById('add-item-form');
    const listEl = document.getElementById('admin-inventory-list');

    function renderList() {
        const items = getInventory();
        listEl.innerHTML = items.map(function(item) {
            const catLabel = item.category.charAt(0).toUpperCase() + item.category.slice(1);
            const hiddenClass = item.hidden ? ' admin-item-hidden' : '';
            return `
                <div class="admin-item${hiddenClass}" data-id="${item.id}">
                    <div class="admin-item-info">
                        <strong>${item.name}</strong>
                        <span class="admin-item-meta">${catLabel} · ${item.condition} · $${item.price}${item.hidden ? ' · Hidden' : ''}</span>
                    </div>
                    <div class="admin-item-actions">
                        <button type="button" class="btn btn-small btn-toggle-visibility" data-id="${item.id}">${item.hidden ? 'Show' : 'Hide'}</button>
                        <button type="button" class="btn btn-small btn-edit" data-id="${item.id}">Edit</button>
                        <button type="button" class="btn btn-small btn-remove" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
        }).join('') || '<p class="admin-empty">No items in inventory.</p>';

        listEl.querySelectorAll('.btn-toggle-visibility').forEach(function(btn) {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const items = getInventory();
                const item = items.find(function(i) { return i.id === id; });
                if (item) {
                    item.hidden = !item.hidden;
                    saveInventory(items);
                    renderList();
                }
            });
        });

        listEl.querySelectorAll('.btn-remove').forEach(function(btn) {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                let items = getInventory();
                items = items.filter(function(i) { return i.id !== id; });
                saveInventory(items);
                renderList();
            });
        });

        listEl.querySelectorAll('.btn-edit').forEach(function(btn) {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const item = getInventory().find(function(i) { return i.id === id; });
                if (item) {
                    editingId = id;
                    document.getElementById('add-name').value = item.name;
                    document.getElementById('add-category').value = item.category;
                    document.getElementById('add-description').value = item.description || '';
                    document.getElementById('add-condition').value = item.condition;
                    document.getElementById('add-price').value = item.price;
                    document.getElementById('form-title').textContent = 'Edit Item';
                    document.getElementById('form-submit-btn').textContent = 'Update Item';
                    document.getElementById('form-cancel-btn').style.display = 'inline-block';
                    document.getElementById('image-inputs').innerHTML = '';
                    (item.images || []).forEach(function(img, idx) {
                        const row = document.createElement('div');
                        row.className = 'image-input-row';
                        const isUrl = img.startsWith('http');
                        row.innerHTML = '<input type="text" class="add-image-url" value="' + (isUrl ? img : '') + '" placeholder="Image URL"><span class="image-input-or">or</span><input type="file" class="add-image-file" accept="image/*"><span class="image-preview">' + (img ? '(has image)' : '') + '</span>';
                        document.getElementById('image-inputs').appendChild(row);
                    });
                    if (!item.images || item.images.length === 0) {
                        document.getElementById('add-another-image').click();
                    }
                    document.querySelector('.admin-add-section').scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    let editingId = null;

    function resetForm() {
        editingId = null;
        addForm.reset();
        document.getElementById('form-title').textContent = 'Add Item';
        document.getElementById('form-submit-btn').textContent = 'Add Item';
        document.getElementById('form-cancel-btn').style.display = 'none';
        document.getElementById('image-inputs').innerHTML = '<div class="image-input-row"><input type="text" class="add-image-url" placeholder="Image URL (paste link)"><span class="image-input-or">or</span><input type="file" class="add-image-file" accept="image/*"></div>';
    }

    document.getElementById('form-cancel-btn').addEventListener('click', function() {
        resetForm();
    });

    addForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const items = getInventory();
        const images = [];
        const existingImages = editingId ? (items.find(function(i) { return i.id === editingId; }) || {}).images || [] : [];

        function collectImagesWithExisting(callback) {
            const urlInputs = addForm.querySelectorAll('.add-image-url');
            const fileInputs = addForm.querySelectorAll('.add-image-file');
            let pending = urlInputs.length;
            if (pending === 0) { callback(); return; }

            urlInputs.forEach(function(input, idx) {
                const url = input.value.trim();
                const fileInput = fileInputs[idx];
                function done() {
                    pending--;
                    if (pending === 0) callback();
                }
                if (url && (url.startsWith('http') || url.startsWith('data:'))) {
                    images.push(url);
                    done();
                } else if (fileInput && fileInput.files && fileInput.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function() {
                        images.push(reader.result);
                        done();
                    };
                    reader.readAsDataURL(fileInput.files[0]);
                } else if (editingId && existingImages[idx]) {
                    images.push(existingImages[idx]);
                    done();
                } else {
                    done();
                }
            });
        }

        collectImagesWithExisting(function() {
            const cat = document.getElementById('add-category').value;
            const name = document.getElementById('add-name').value.trim();
            const description = document.getElementById('add-description').value.trim();
            const condition = document.getElementById('add-condition').value;
            const price = document.getElementById('add-price').value.trim();

            if (editingId) {
                const item = items.find(function(i) { return i.id === editingId; });
                if (item) {
                    item.name = name;
                    item.category = cat;
                    item.description = description;
                    item.condition = condition;
                    item.price = price;
                    item.images = images.length > 0 ? images : (item.images || [getPlaceholderImage(cat, item.id)]);
                }
                resetForm();
            } else {
                const newItem = {
                    id: generateId(),
                    category: cat,
                    condition: condition,
                    name: name,
                    description: description,
                    price: price,
                    images: images.length > 0 ? images : [getPlaceholderImage(cat, generateId())],
                    hidden: false
                };
                items.push(newItem);
                resetForm();
            }
            saveInventory(items);
            renderList();
        });
    });

    document.getElementById('add-another-image').addEventListener('click', function() {
        const container = document.getElementById('image-inputs');
        const row = document.createElement('div');
        row.className = 'image-input-row';
        row.innerHTML = '<input type="text" class="add-image-url" placeholder="Image URL (paste link)"><span class="image-input-or">or</span><input type="file" class="add-image-file" accept="image/*">';
        container.appendChild(row);
    });

    renderList();
});
