fetch('/api/items')
  .then(res => res.json())
  .then(items => {
    const list = document.getElementById('item-list');
    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'item';
      div.innerHTML = `
        <h3>${item.title} (${item.type})</h3>
        <p>${item.description}</p>
        <p>Category: ${item.category || 'N/A'}</p>
        <p>Contact: ${item.contact}</p>
      `;
      list.appendChild(div);
    });
  });
