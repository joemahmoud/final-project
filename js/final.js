$(document).ready(function(){
  $(".owl-carousel").owlCarousel(
    {
        items : 5 ,
        nav : true ,
        navText : ['<i class="fa-solid fa-angle-left"></i>' , '<i class="fa-solid fa-angle-right"></i>']

    }
  );
});

const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

/////

function updateClockTime() {
    let now = new Date();
    let h = String(now.getHours()).padStart(2, '0');
    let m = String(now.getMinutes()).padStart(2, '0');
    let s = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("clock-h").innerText = h;
    document.getElementById("clock-m").innerText = m;
    document.getElementById("clock-s").innerText = s;
  }
  setInterval(updateClockTime, 1000);
  updateClockTime();

  //////////////
  
  window.addEventListener('scroll', () => {
  let scrollTop = window.scrollY || document.documentElement.scrollTop;
  let topBtn = document.getElementById('topBtn');

  if (scrollTop > 600) {
    topBtn.classList.remove('d-none');
  } else {
    topBtn.classList.add('d-none');
  }
});
