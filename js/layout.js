// layout.js - header, menu and footer for every page
// change the menu or footer here and all pages update

var menuItems = [
  ["index.html", "Home"],
  ["about.html", "About Us"],
  ["services.html", "Services"],
  ["facilities.html", "Facilities"],
  ["gallery.html", "Gallery"],
  ["admissions.html", "Admissions"],
  ["news.html", "News"],
  ["contact.html", "Contact"]
];

var siteName = "Lei Care Home";
var tagline = "Residential and respite care in Leicester";
var address = "12 Example Road, Leicester, LE1 1AA";
var phone = "0116 000 0000";
var email = "info@leicarehome-example.co.uk";

function getCurrentPage() {
  var page = window.location.pathname.split("/").pop();
  if (page == "") {
    page = "index.html";
  }
  return page;
}

function makeHeader() {
  var html = "";
  html += '<a class="skip" href="#content">Skip to main content</a>';
  html += '<div id="topInfo"><span>Call us: <a href="tel:' + phone.replace(/ /g, "") + '">' + phone + "</a></span>";
  html += "<span>Visiting 10am to 7pm every day</span></div>";
  html += '<div class="masthead">';
  html += '<a class="brand" href="index.html"><span class="brand-name">' + siteName + '</span>';
  html += '<span class="brand-tag">' + tagline + "</span></a>";
  html += '<button id="menuButton" type="button" aria-expanded="false" aria-controls="nav" onclick="toggleMenu()">Menu</button>';
  html += "</div>";
  document.getElementById("header").innerHTML = html;
}

function makeMenu() {
  var current = getCurrentPage();
  var html = "";

  for (var i = 0; i < menuItems.length; i++) {
    var file = menuItems[i][0];
    var text = menuItems[i][1];

    if (file == current) {
      html += '<a href="' + file + '" class="active" aria-current="page">' + text + "</a>";
    } else {
      html += '<a href="' + file + '">' + text + "</a>";
    }
  }

  var nav = document.getElementById("nav");
  nav.setAttribute("aria-label", "Main");
  nav.innerHTML = html;
}

function makeFooter() {
  var links = "";
  for (var i = 0; i < menuItems.length; i++) {
    links += '<li><a href="' + menuItems[i][0] + '">' + menuItems[i][1] + "</a></li>";
  }

  var html = "";
  html += '<div class="footer-grid">';
  html += '<div><p class="footer-name">' + siteName + "</p><p>" + address + "</p></div>";
  html += '<div><h2 class="footer-title">Contact</h2>';
  html += '<p>Phone: <a href="tel:' + phone.replace(/ /g, "") + '">' + phone + "</a></p>";
  html += '<p>Email: <a href="mailto:' + email + '">' + email + "</a></p></div>";
  html += '<div><h2 class="footer-title">Pages</h2><ul>' + links + "</ul></div>";
  html += "</div>";
  html += '<div class="footer-base"><p>&copy; 2026 ' + siteName + "</p></div>";
  html += '<button id="topButton" type="button" onclick="goToTop()">Top</button>';
  document.getElementById("footer").innerHTML = html;
}

makeHeader();
makeMenu();
makeFooter();
