const params = new URLSearchParams(window.location.search);
const id = params.get('id');

const property = properties.find((p) => p.id == id);

let currentIndex = 0;

const mainImage = document.getElementById('mainImage');

if (property) {
  document.getElementById('propertyTitle').textContent = property.title;
  document.getElementById('propertyAddress').textContent = property.address;
  document.getElementById('propertyPrice').textContent = '₦ ' + property.amount;
  document.getElementById('propertyDescription').textContent = property.description;

  document.getElementById('beds').textContent = property.beds;
  document.getElementById('baths').textContent = property.baths;
  document.getElementById('area').textContent = property.area;

  mainImage.src = property.images[0];

  const thumbs = document.getElementById('thumbnails');

  property.images.forEach((img, index) => {
    const image = document.createElement('img');

    image.src = img;

    image.addEventListener('click', () => {
      mainImage.src = img;
      currentIndex = index;
    });

    thumbs.appendChild(image);
  });

  document.getElementById('nextBtn').addEventListener('click', () => {
    currentIndex++;

    if (currentIndex >= property.images.length) {
      currentIndex = 0;
    }

    mainImage.src = property.images[currentIndex];
  });

  document.getElementById('prevBtn').addEventListener('click', () => {
    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = property.images.length - 1;
    }

    mainImage.src = property.images[currentIndex];
  });

  const whatsappMessage = `Hello, I want to schedule an inspection for ${property.title}`;

  document.getElementById('whatsappBtn').href = `https://wa.me/2348101150718?text=${encodeURIComponent(whatsappMessage)}`;
}
