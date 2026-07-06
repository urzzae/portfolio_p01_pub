// library.js
$(document).ready(function () {
  // pc 메뉴
  $("header .gnb > li").hover(
    function () {
      $(".overlayer").stop().slideDown();
      $(".depth2").stop().slideDown();
    },
    function () {
      $(".overlayer").stop().slideUp();
      $(".depth2").stop().slideUp();
    },
  );

  // 언어 선택
  $(".lang_click > a").click(function () {
    $(this).next().slideToggle();
  });

  // 모바일 메뉴
  $(".hambuger_bar").on("click", function () {
    $(".momenu_wrap").addClass("visible");
    $(".dim").show();
    $("body").css("overflow-y", "hidden");
  });
  $(".mo_close").on("click", function () {
    $(".momenu_wrap").removeClass("visible");
    $(".dim").hide();
    $("body").css("overflow", "auto");
  });
  $(".dim").on("click", function () {
    $(".momenu_wrap").removeClass("visible");
    $(".dim").hide();
    $("body").css("overflow", "auto");
  });
  $(".on").toggleClass("down_move");
  $(".momenu_wrap > nav > .gnb > li > a").on("click", function () {
    $(this).toggleClass("down_move");
    $(this).next(".depth2").slideToggle(300);
    $(".depth2")
      .not($(this).siblings())
      .slideUp(300)
      .prev()
      .removeClass("down_move");
  });

  // footer 배너 슬라이드
  $(".banner_slide").slick({
    draggable: false,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    pauseOnFocus: false,
    preletrow: $("#banner_controller > .prev"),
    nextArrow: $("#banner_controller > .next"),
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
    ],
  });
  $("#banner_controller .stop").on("click", function () {
    $(this).css("display", "none");
    $(".banner_slide").slick("slickPause");
    $("#banner_controller .play").css("display", "inline-block");
  });
  $("#banner_controller .play").on("click", function () {
    $(".banner_slide").slick("slickPlay");
    $(this).css("display", "none");
    $("#banner_controller .stop").css("display", "inline-block");
  });

  // footer 유관사이트
  $(".relate_list").hide();
  $(".footer_relate").on("click", function () {
    $(this).find(".relate_list").slideToggle();

    let $this = $(this);

    if ($this.hasClass("click")) {
      $this.removeClass("click");
    } else {
      $this.addClass("click");
    }
  });
});
