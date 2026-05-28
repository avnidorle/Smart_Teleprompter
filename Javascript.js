let token = "";

async function fetchItems() {
  const search = document.getElementById("search").value;

  const res = await fetch(`http://localhost:8080/items?search=${search}`);
  const data = await res.json();

  let html = "";

  data.forEach(item => {
    html += `
      <div class="item">
        <img src="http://localhost:8080/${item.imageUrl}" />
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p><b>₹${item.price}</b></p>
        <button class="btn">💬 Chat</button>
      </div>
    `;
  });

  document.getElementById("items").innerHTML = html;
}

fetchItems();