$(function () {
  $("#walk-tree").on("click", function () {
    $("#log").empty();
    $("#tree li").removeClass("active");
    walkList($("#tree"), 0);
  });

  $("#clear-log").on("click", function () {
    $("#log").empty();
    $("#tree li").removeClass("active");
  });
});

/**
 * Recursively walk a nested <ul> with jQuery.
 * Each call processes the current list, then walks any nested lists.
 */
function walkList($list, depth) {
  $list.children("li").each(function () {
    var $item = $(this);
    var label = $item.clone().children("ul").remove().end().text().trim();

    $item.addClass("active");
    $("#log").append(
      $("<li></li>").text("depth " + depth + ": " + label)
    );

    var $nested = $item.children("ul");
    if ($nested.length) {
      walkList($nested, depth + 1);
    }
  });
}
