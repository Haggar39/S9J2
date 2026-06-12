$(document).ready(function () {

  let slides = $('.slide');
  let totalSlides = slides.length;
  let currentSlide = 0;
  let autoPlay;

  slides.hide();
  slides.eq(0).show();

  slides.each(function (index) {

    $('.dots').append(
      '<span class="dot" data-index="' + index + '"></span>'
    );

  });

  $('.dot:first').addClass('active');

  function updateDots() {

    $('.dot').removeClass('active');
    $('.dot').eq(currentSlide).addClass('active');

  }

  function showSlide(index) {

    slides.stop(true, true).fadeOut(400);

    slides.eq(index).stop(true, true).fadeIn(400);

    currentSlide = index;

    updateDots();

  }

  function nextSlide() {

    let next = currentSlide + 1;

    if (next >= totalSlides) {
      next = 0;
    }

    showSlide(next);

  }

  function previousSlide() {

    let prev = currentSlide - 1;

    if (prev < 0) {
      prev = totalSlides - 1;
    }

    showSlide(prev);

  }

  $('#next').click(function () {

    nextSlide();

  });

  $('#prev').click(function () {

    previousSlide();

  });

  $('.dots').on('click', '.dot', function () {

    let index = $(this).data('index');

    showSlide(index);

  });

  function startAutoPlay() {

    autoPlay = setInterval(function () {

      nextSlide();

    }, 5000);

  }

  function stopAutoPlay() {

    clearInterval(autoPlay);

  }

  $('.carousel').hover(

    function () {
      stopAutoPlay();
    },

    function () {
      startAutoPlay();
    }

  );

  startAutoPlay();

});