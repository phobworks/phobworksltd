const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
  const value = document.getElementById('propertySearch').value.toLowerCase();

  const results = properties.filter(
    (property) =>
      property.title.toLowerCase().includes(value) || property.address.toLowerCase().includes(value) || property.description.toLowerCase().includes(value),
  );

  container.innerHTML = '';

  if (results.length === 0) {
    container.innerHTML = '<p>No property found</p>';
    return;
  }

  results.forEach((property) => {
    container.innerHTML += `
    
    <div class="viewed__props">

      <a href="property.html?id=${property.id}" style="text-decoration:none;color:inherit;">

        <div class="props__images">
          <img src="${property.images[0]}">
        </div>

        <div class="props__ad">
          <div class="prop__location">
            <p>${property.address}</p>
          </div>
        </div>

        <div class="props__value">
          <h3>${property.title}</h3>
          <h3>&#8358 ${property.amount}</h3>
        </div>

      </a>

    </div>

    `;
  });
});
