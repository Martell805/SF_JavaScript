const projects = [
  {
    id: 'admiral', title: 'Rostov-on-Don, Admiral',
    city: 'Rostov-on-Don', building: 'LCD admiral',
    area: 81, months: 3.5, cost: 'Upon request',
    image: 'images/admiral.jpg', alt: 'Two armchairs beside a window overlooking the river'
  },
  {
    id: 'sochi', title: 'Sochi Thieves',
    city: 'Sochi', building: 'Thieves',
    area: 105, months: 4, cost: 'Upon request',
    image: 'images/sochi.jpg', alt: 'Dining room with blue chairs and a textured wall'
  },
  {
    id: 'patriotic', title: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don', building: 'Patriotic',
    area: 93, months: 3, cost: 'Upon request',
    image: 'images/patriotic.jpg', alt: 'Living room with floating shelves and a white coffee table'
  }
];

const slider = document.querySelector('.projects');
const photo = slider.querySelector('.photo');
const links = slider.querySelector('.links');
const dots = slider.querySelector('.dots');
let current = 0;

const controls = projects.map((project, index) => {
  const link = document.createElement('a');
  link.href = '#' + project.id;
  link.textContent = project.title;
  link.addEventListener('click', event => {
    event.preventDefault();
    showProject(index);
  });
  links.append(link);

  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Show ' + project.title);
  dot.addEventListener('click', () => showProject(index));
  dots.append(dot);
  return { link, dot };
});

function showProject(index) {
  current = (index + projects.length) % projects.length;
  const project = projects[current];
  photo.src = project.image;
  photo.alt = project.alt;
  slider.querySelector('#city').textContent = project.city + '\n' + project.building;
  slider.querySelector('#area').textContent = project.area + ' m²';
  slider.querySelector('#time').textContent = project.months + ' months';
  slider.querySelector('#cost').textContent = project.cost;

  controls.forEach(({ link, dot }, i) => {
    link.setAttribute('aria-current', String(i === current));
    dot.setAttribute('aria-pressed', String(i === current));
  });
}

slider.querySelector('.previous').addEventListener('click', () => showProject(current - 1));
slider.querySelector('.next').addEventListener('click', () => showProject(current + 1));
slider.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showProject(current - 1);
  if (event.key === 'ArrowRight') showProject(current + 1);
});

const initial = projects.findIndex(project => '#' + project.id === location.hash);
showProject(initial < 0 ? 0 : initial);
