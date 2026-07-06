// home.js
$(document).ready(function () {
  // 상단 팝업 슬라이더
  $(".top_popup_slide").slick({
    draggable: false,
    speed: 800,
  });
  $(".popup_check > a").click(function () {
    $(".popup_wrap").addClass("close");
    $("header").addClass("close");
    $(".visual").addClass("close");
  });

  // 게시판 목록 탭
  $(".board > .board_content:not(:first)").hide();
  $(".board  > .tab_list > li").click(function () {
    datanum = $(this).attr("data-board");
    $(".board  > .board_content").hide();
    $("#board" + datanum).show();
    $(".board  > .tab_list > li").removeClass("active");
    $(this).addClass("active");
  });

  // 팝업존
  $(".popup_slide").slick({
    draggable: false,
    pauseOnHover: false,
    speed: 800,
    autoplay: true,
    preletrow: $("#popup_controller > .prev"),
    nextArrow: $("#popup_controller > .next"),
  });
  $("#popup_controller .stop").on("click", function () {
    $(this).css("display", "none");
    $(".popup_slide").slick("slickPause");
    $("#popup_controller .play").css("display", "inline-block");
  });
  $("#popup_controller .play").on("click", function () {
    $(".popup_slide").slick("slickPlay");
    $(this).css("display", "none");
    $("#popup_controller .stop").css("display", "inline-block");
  });

  // 주제별 컬렉션
  $(".collection_slide").slick({
    draggable: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnFocus: false,
    speed: 800,
    dots: true,
    preletrow: false,
    nextArrow: false,
  });

  // 관내 사이트 탭
  $(".relate_site > .relate_site_content:not(:first)").hide();
  $(".relate_site > .tab_list > li").click(function () {
    datanum = $(this).attr("data-relate");
    $(".relate_site  > .relate_site_content").hide();
    $("#relate_site" + datanum).show();
    $(".relate_site  > .tab_list > li").removeClass("active");
    $(this).addClass("active");
  });
});
