// sub.js
$(document).ready(function () {
  // 모바일 depth2
  $(".mo_content_depth2 > ul").hide();
  $(".mo_content_depth2 > a").click(function () {
    $(this).next().slideToggle();

    let $this = $(this);

    if ($this.hasClass("click")) {
      $this.removeClass("click");
    } else {
      $this.addClass("click");
    }
  });

  // pc 서브 메뉴
  $(".sub > a").on("click", function () {
    $(this).next(".depth3").slideToggle();
    $(".depth3")
      .not($(this).siblings())
      .slideUp(300)
      .prev()
      .removeClass("click");

    let $this = $(this);

    if ($this.hasClass("click")) {
      $this.removeClass("click");
    } else {
      $this.addClass("click");
    }
  });
});
