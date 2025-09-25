document.addEventListener('DOMContentLoaded', () => {
  // Fade-in sections
  const sections = document.querySelectorAll('section');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });

  sections.forEach(section => observer.observe(section));

  // Scroll to top button
  const scrollBtn = document.createElement('div');
  scrollBtn.id = 'scrollTopBtn';
  scrollBtn.innerHTML = '↑';
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    if(window.scrollY > 300){
      scrollBtn.style.display = 'block';
    } else {
      scrollBtn.style.display = 'none';
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Set the launch date (YYYY, MM-1, DD, HH, MM, SS)
const launchDate = new Date("2025-10-15 10:00:00").getTime();

function updateTimer() {
  const now = new Date().getTime();
  const distance = launchDate - now;

  if(distance < 0){
    document.getElementById("timer").innerHTML = "Launched!";
    clearInterval(timerInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days.toString().padStart(2,'0');
  document.getElementById("hours").innerText = hours.toString().padStart(2,'0');
  document.getElementById("minutes").innerText = minutes.toString().padStart(2,'0');
  document.getElementById("seconds").innerText = seconds.toString().padStart(2,'0');
}

// Update every second
const timerInterval = setInterval(updateTimer, 1000);
updateTimer(); // initial call

const triggerBottom = window.innerHeight * 0.9; 
