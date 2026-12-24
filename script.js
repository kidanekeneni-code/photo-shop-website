// 1. Mobile menu: show and hide the menu when Menu is clicked
var menuButton = document.getElementById("menuButton");
var mainMenu = document.getElementById("mainMenu");

menuButton.addEventListener("click", function () {
  mainMenu.classList.toggle("open");
});

// Close the mobile menu after a link is clicked
var menuLinks = mainMenu.getElementsByTagName("a");
for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function () {
    mainMenu.classList.remove("open");
  });
}

// 2. Gallery filter: show only one category
var filterButtons = document.querySelectorAll(".filter");
var photos = document.querySelectorAll(".photo");

function filterGallery(category) {
  for (var i = 0; i < photos.length; i++) {
    var photoCategory = photos[i].getAttribute("data-category");

    if (category === "all" || category === photoCategory) {
      photos[i].classList.remove("hide");
    } else {
      photos[i].classList.add("hide");
    }
  }
}

for (var j = 0; j < filterButtons.length; j++) {
  filterButtons[j].addEventListener("click", function () {
    // Remove active colour from all buttons
    for (var k = 0; k < filterButtons.length; k++) {
      filterButtons[k].classList.remove("active");
    }

    // Add active colour to the clicked button
    this.classList.add("active");

    // Read data-filter and filter the gallery
    var category = this.getAttribute("data-filter");
    filterGallery(category);
  });
}

// 3. Lightbox: click a photo to see it big
var lightbox = document.getElementById("lightbox");
var bigPhoto = document.getElementById("bigPhoto");
var bigCaption = document.getElementById("bigCaption");
var closeButton = document.getElementById("closeLightbox");

for (var p = 0; p < photos.length; p++) {
  photos[p].addEventListener("click", function () {
    var image = this.getElementsByTagName("img")[0];
    var caption = this.getElementsByTagName("figcaption")[0];

    bigPhoto.src = image.src;
    bigPhoto.alt = image.alt;
    bigCaption.textContent = caption.textContent;
    lightbox.style.display = "block";
  });
}

closeButton.addEventListener("click", function () {
  lightbox.style.display = "none";
});

// Close lightbox when the dark background is clicked
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// 4. Print price calculator
var calculateButton = document.getElementById("calculateButton");

function calculatePrice() {
  var price = Number(document.getElementById("size").value);
  var quantity = Number(document.getElementById("quantity").value);
  var frame = document.getElementById("frame").checked;
  var totalBox = document.getElementById("total");

  if (quantity < 1 || isNaN(quantity)) {
    totalBox.textContent = "Please write quantity 1 or more.";
    return;
  }

  var total = price * quantity;

  if (frame === true) {
    total = total + (200 * quantity);
  }

  totalBox.textContent = "Total: " + total + " birr";
}

calculateButton.addEventListener("click", calculatePrice);

// 5. Booking form validation
var bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {
  // Stop the page from reloading
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var service = document.getElementById("service").value;
  var message = document.getElementById("formMessage");

  if (name === "") {
    message.textContent = "Please write your name.";
    message.className = "error";
    return;
  }

  if (phone.length < 9) {
    message.textContent = "Please write a correct phone number.";
    message.className = "error";
    return;
  }

  if (service === "") {
    message.textContent = "Please choose a service.";
    message.className = "error";
    return;
  }

  message.textContent = "Thank you, " + name + ". We received your " + service + " booking. We will call " + phone + ".";
  message.className = "success";
  bookingForm.reset();
});
