// gallery.js - shows the pictures and the filter buttons

var pictures = [
  { file: "front.jpg", caption: "The front of the home", type: "inside" },
  { file: "lounge.jpg", caption: "The main lounge", type: "inside" },
  { file: "dining.jpg", caption: "The dining room", type: "inside" },
  { file: "bedroom.jpg", caption: "A single bedroom", type: "bedrooms" },
  { file: "bedroom2.jpg", caption: "A bedroom with en-suite", type: "bedrooms" },
  { file: "garden.jpg", caption: "The garden patio", type: "garden" },
  { file: "garden-party.jpg", caption: "Summer afternoon in the garden", type: "garden" },
  { file: "christmas-fair.jpg", caption: "Christmas fair", type: "events" },
  { file: "music-afternoon.jpg", caption: "Music afternoon", type: "events" }
];

var shown = pictures;

function showPictures(list) {
  var html = "";
  for (var i = 0; i < list.length; i++) {
    html += '<div class="photo" tabindex="0" role="button" onclick="openImage(' + i + ')" onkeydown="photoKey(event, ' + i + ')">';
    html += '<img src="images/' + list[i].file + '" alt="' + list[i].caption + '" loading="lazy">';
    html += "<p>" + list[i].caption + "</p>";
    html += "</div>";
  }
  document.getElementById("galleryGrid").innerHTML = html;
  shown = list;
}

function photoKey(e, i) {
  if (e.key == "Enter" || e.key == " ") {
    e.preventDefault();
    openImage(i);
  }
}

function markFilter(type) {
  var buttons = document.querySelectorAll(".filters button");
  for (var i = 0; i < buttons.length; i++) {
    var active = buttons[i].getAttribute("data-filter") == type;
    buttons[i].setAttribute("aria-pressed", active ? "true" : "false");
  }
}

function filterGallery(type) {
  markFilter(type);
  if (type == "all") {
    showPictures(pictures);
    return;
  }
  var list = [];
  for (var i = 0; i < pictures.length; i++) {
    if (pictures[i].type == type) {
      list.push(pictures[i]);
    }
  }
  showPictures(list);
}

function openImage(i) {
  document.getElementById("bigImage").src = "images/" + shown[i].file;
  document.getElementById("bigImage").alt = shown[i].caption;
  document.getElementById("bigCaption").innerHTML = shown[i].caption;
  document.getElementById("lightbox").style.display = "flex";
}

function closeImage() {
  document.getElementById("lightbox").style.display = "none";
}

// escape key closes the big picture
document.onkeydown = function (e) {
  if (e.key == "Escape") {
    closeImage();
  }
};

markFilter("all");
showPictures(pictures);
