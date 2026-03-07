/* ======== nav bar scroll reveal ========= */
window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.toggle('window-scrolled', window.scrollY > 0);
});
/* ======== nav bar scroll reveal end ========= */

/* Navbar  */
const nav = document.querySelector('.nav__links');
const openNavBtn = document.querySelector('#nav__toggle-open');
const closeNavBtn = document.querySelector('#nav__toggle-close');

const openNav = () => {
  nav.style.display = 'flex';
  openNavBtn.style.display = 'none';
  closeNavBtn.style.display = 'inline-block';
  nav.classList.remove('reverse'); // Remove reverse class when opening nav
};

openNavBtn.addEventListener('click', openNav);

const closeNav = () => {
  // Add reverse class to apply reverse animation
  nav.classList.add('reverse');

  // Wait for the animation to complete before hiding nav
  setTimeout(() => {
    nav.style.display = 'none';
    openNavBtn.style.display = 'inline-block';
    closeNavBtn.style.display = 'none';
  }, 1000); // Match the duration of the animation (1s)
};

closeNavBtn.addEventListener('click', closeNav);

nav.querySelectorAll('li a').forEach((navLink) => {
  navLink.addEventListener('click', closeNav);
});

// ========================================================
const container = document.getElementById('propertiesContainer');
const loadMoreBtn = document.getElementById('loadMoreBtn');

let visibleItems = 3;

function displayProperties() {
  container.innerHTML = '';

  const visibleProperties = properties.slice(0, visibleItems);

  visibleProperties.forEach((property) => {
    container.innerHTML += `
    
    <div class="viewed__props">

      <a href="property.html?id=${property.id}" style="text-decoration:none;color:inherit;">

        <div class="props__images">
          <img src="${property.images[0]}" alt="${property.title}">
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
}

displayProperties();

loadMoreBtn.addEventListener('click', () => {
  visibleItems += 3;

  if (visibleItems >= properties.length) {
    loadMoreBtn.style.display = 'none';
  }

  displayProperties();
});
