$(document).ready(function () {

  $('.tab-content').hide();
  $('.tab-content:first').show();

  $('.tab-link:first').addClass('active');

  $('.tab-link').click(function () {

    let tabId = $(this).data('tab');

    $('.tab-link').removeClass('active');
    $(this).addClass('active');

    $('.tab-content').fadeOut(200);

    setTimeout(function () {
      $('#' + tabId).fadeIn(300);
    }, 200);

  });

});