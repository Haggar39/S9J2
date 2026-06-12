$(document).ready(function () {

  $('#avatar').click(function (e) {

    e.stopPropagation();

    $('#dropdown-menu').slideToggle(250);

  });

  $(document).click(function () {

    $('#dropdown-menu').slideUp(250);

  });

  $('#dropdown-menu').click(function (e) {

    e.stopPropagation();

  });

});