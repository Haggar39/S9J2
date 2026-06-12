$(document).ready(function () {

  function closeModals() {

    $('.modal').fadeOut(300);
    $('#modal-overlay').fadeOut(300);

  }

  $('#login-btn').click(function (e) {

    e.preventDefault();

    $('#modal-overlay').fadeIn(300);
    $('#login-modal').fadeIn(300);

  });

  $('#signup-btn').click(function (e) {

    e.preventDefault();

    $('#modal-overlay').fadeIn(300);
    $('#signup-modal').fadeIn(300);

  });

  $('.close-modal').click(function () {

    closeModals();

  });

  $('#modal-overlay').click(function () {

    closeModals();

  });

  $(document).keyup(function (e) {

    if (e.key === "Escape") {
      closeModals();
    }

  });

});