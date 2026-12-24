# Harar Photo Shop Website - Code Explanation

Student: Keneni Kidane

This document explains the website in simple English. Read it before the teacher asks questions.

## 1. What is the website?

It is a single-page website for a photo shop. It has Home, About, Services, Gallery, Pricing and Contact.

I used only:

- HTML for content and structure
- CSS for colour, spacing and layout
- JavaScript for clicking, filtering, calculating and form checking

I did not use a framework or library. No Bootstrap, no React, no jQuery.

## 2. Files

```text
photo-shop-website/
  index.html       page content
  style.css        design
  script.js        actions
  images/          photos
  docs/            this explanation
  README.md        short project information
```

Why separate files? HTML, CSS and JavaScript have different jobs. Separate files are clean and easy to change.

## 3. HTML explained

### First lines

```html
<!DOCTYPE html>
<html lang="en">
```

`DOCTYPE` tells the browser this is HTML5. `lang="en"` says the language is English.

### Head

The `head` is information about the page. The user does not see most of it.

- `meta charset="UTF-8"` helps the browser read letters correctly.
- `meta viewport` helps the page fit a phone screen.
- `title` is the name on the browser tab.
- `link rel="stylesheet" href="style.css"` connects the CSS file.

### Body

The `body` contains everything the user sees.

### Header and nav

`header` is the top part. Inside it:

- `a class="logo"` is the shop name and a link to Home.
- `button id="menuButton"` is the Menu button for phones.
- `nav id="mainMenu"` contains menu links.

Menu links use `#home`, `#about` and so on. The `#` means go to an element with that `id` on the same page. Example: `href="#gallery"` goes to `<section id="gallery">`.

### Sections

Each main part is a `section` with an `id`:

- `home` - first part, shop introduction and photo
- `about` - information about the shop
- `services` - four service cards
- `gallery` - photos and filter buttons
- `pricing` - price table and calculator
- `contact` - address and booking form

Semantic tags like `header`, `nav`, `section` and `footer` explain the meaning of each part. They are better than using `div` for everything.

### Class and id

- `class` can be used many times. Example: many elements use `class="container"` or `class="card"`.
- `id` is used one time. Example: `id="menuButton"`, `id="bookingForm"`.

JavaScript uses `id` to find one element. CSS uses `class` to style many elements in the same way.

### Home

`h1` is the biggest heading. There is one `h1` because it is the main title of the page.

The two links look like buttons because CSS gives them class `button`. They are still links because they go to Pricing and Contact sections.

`img src="images/hero.jpg"` shows a photo. `alt` text explains the photo if the photo does not load and helps blind users with a screen reader.

### About

This section uses an image, paragraphs and a `ul` list. `ul` is an unordered list and `li` is each list item.

### Services

Four `div class="card"` boxes. Each card has `h3`, description and price. `strong` makes important text bold.

### Gallery

Filter buttons have `data-filter`. Example:

```html
<button class="filter" data-filter="portrait">Portrait</button>
```

Each photo has `data-category`:

```html
<figure class="photo" data-category="portrait">
```

`figure` groups a photo and its caption. `figcaption` is the caption text.

JavaScript compares `data-filter` and `data-category`. If they are the same, the photo stays. If not, the photo is hidden.

### Lightbox

The lightbox is a `div` for the big photo. At first CSS hides it with `display: none`. When a gallery photo is clicked, JavaScript copies the photo and caption into the lightbox and shows it.

### Pricing table

`table` shows prices in rows and columns.

- `tr` = table row
- `th` = table heading
- `td` = table data

### Calculator

- `select id="size"` lets the user choose size. Each `option value` is the price number: 40, 70 or 150.
- `input id="quantity" type="number"` is for how many prints.
- `input id="frame" type="checkbox"` asks if the user wants a frame.
- `button id="calculateButton"` starts the calculation.
- `p id="total"` shows the answer.

### Contact form

`form id="bookingForm"` contains name, phone, service and message.

`label for="name"` connects the label to `input id="name"`. Clicking the label puts the cursor in the input.

Input types:

- `type="text"` for name
- `type="tel"` for phone
- `select` for service
- `textarea` for a long message
- `button type="submit"` sends the form

`novalidate` stops the browser's own form checking because I wrote my own checking in JavaScript.

### Footer and script

`footer` is the bottom part. At the end of body:

```html
<script src="script.js"></script>
```

The script is at the end so HTML loads first. Then JavaScript can find the elements. If JavaScript was in the head, it might look for a button before the button exists.

## 4. CSS explained

### All elements

```css
* { box-sizing: border-box; }
```

`*` means all elements. `border-box` means padding and border are inside the width. This makes size calculation easier.

### Body

Body sets margin 0, Arial font, warm off-white background `#faf7f2`, dark text and line height 1.6 for easy reading.

Headings use Georgia serif font. Body text uses Arial. These are normal fonts already on computers, so no internet font is needed.

### Container

```css
.container {
  width: 90%;
  max-width: 1050px;
  margin: 0 auto;
}
```

Content takes 90% of the screen but never more than 1050px. `margin: 0 auto` puts it in the centre.

### Header

Header is white with a bottom border. `position: sticky; top: 0;` keeps the menu at the top when scrolling.

`.header-row` uses Flexbox:

```css
display: flex;
justify-content: space-between;
align-items: center;
```

Flexbox puts logo and menu in one row. `space-between` pushes them to left and right. `align-items: center` centres them vertically.

### Buttons

Buttons are flat brown with white text. No gradient and no shadow. This keeps the design simple and normal.

`:hover` changes colour when the mouse is on a button or link.

### Layout

`.home-row` and `.two-columns` use Flexbox with `gap` for space between columns. `flex: 1` makes columns share space equally.

`.cards` and `.gallery` use `flex-wrap: wrap`, so cards move to the next line if there is no space.

### Images

`object-fit: cover` fills the photo box and cuts extra parts. The photo does not stretch and look bad.

Gallery photos have fixed height 220px so all boxes look equal.

### Gallery filter

`.hide { display: none; }` hides a photo. JavaScript adds and removes this class.

`.filter.active` colours the selected filter button brown.

### Lightbox

`position: fixed` keeps the lightbox on the screen even when scrolling. `width: 100%` and `height: 100%` cover the whole screen. `rgba(0,0,0,0.85)` is black with transparency, so the page behind is dark.

### Table

`border-collapse: collapse` joins table borders into one line. Heading row is brown with white text.

### Form and calculator

Inputs have width 100%, padding and a grey border. Labels are block, so each label is on its own line above the input.

`.error` is red and `.success` is green. JavaScript changes the message class.

### Responsive design / media query

```css
@media (max-width: 760px) { ... }
```

This means: if screen width is 760px or less, use these rules. This is for phones.

On phones:

- Menu button appears.
- Normal nav is hidden until it gets class `open`.
- Columns become one column with `flex-direction: column`.
- Cards and photos become width 100%.
- Heading becomes smaller.

This is responsive design: one website changes layout for different screen sizes.

## 5. JavaScript explained

JavaScript is in `script.js`. It has five parts.

### Part 1: Mobile menu

```js
var menuButton = document.getElementById("menuButton");
```

`document` is the HTML page. `getElementById` finds the element with that id and saves it in a variable.

```js
menuButton.addEventListener("click", function () {
  mainMenu.classList.toggle("open");
});
```

`addEventListener` waits for an action. Here it waits for click. `classList.toggle` adds class `open` if it is not there, and removes it if it is there. CSS `nav.open` shows the menu.

A `for` loop adds a click listener to every menu link. When a link is clicked, `classList.remove("open")` closes the menu.

### Part 2: Gallery filter

`querySelectorAll(".filter")` finds all filter buttons. `querySelectorAll(".photo")` finds all photos. The dot means class.

Function `filterGallery(category)` receives a category like `"portrait"`.

The loop checks every photo:

- `getAttribute("data-category")` reads the photo category.
- If category is `"all"` or equal to photo category, remove `hide`.
- Else, add `hide`.

`===` means exactly equal. It checks value and type.

When a filter button is clicked, the code removes `active` from all buttons, adds `active` to the clicked button with `this`, reads `data-filter`, then calls `filterGallery(category)`.

`this` means the button that was clicked.

### Part 3: Lightbox

When a photo is clicked, JavaScript finds the `img` and `figcaption` inside that photo.

It copies:

- image `src` to big photo
- image `alt` to big photo
- caption text to big caption

Then `lightbox.style.display = "block"` shows the lightbox.

Close button sets display to `"none"`.

Clicking the dark background also closes it. `event.target === lightbox` checks the user clicked the background itself, not the photo.

### Part 4: Price calculator

`calculatePrice()` reads size price, quantity and frame checkbox.

`Number(...)` changes text from input into a number so we can multiply. Input values are text at first.

Validation: if quantity is less than 1 or `isNaN(quantity)` (not a number), show an error and `return`. Return stops the function.

Calculation:

```js
var total = price * quantity;
if (frame === true) {
  total = total + (200 * quantity);
}
```

Example: medium 70 birr, quantity 3, with frame:
70 x 3 = 210. Frame 200 x 3 = 600. Total = 810 birr.

`textContent` changes the text inside the total paragraph.

### Part 5: Form validation

The form listens for `submit`.

`event.preventDefault()` stops page reload. Without it, the page would reload and the message would disappear.

`.value` reads input text. `.trim()` removes spaces at start and end, so spaces alone are not accepted as a name.

Checks in order:

1. Name empty: show "Please write your name."
2. Phone length less than 9: show phone error.
3. Service empty: show "Please choose a service."

Each error sets `message.className = "error"` for red colour and returns.

If all are correct, it shows a success message using the name, service and phone. String joining with `+` is concatenation.

`bookingForm.reset()` clears the form after success.

Note: this form does not send data to a server because we only learned HTML, CSS and JavaScript. A real shop would need a backend or email service later.

## 6. Important concepts for teacher questions

**What is HTML?** Structure and content of the page.

**What is CSS?** Design: colour, font, spacing and layout.

**What is JavaScript?** Behaviour: what happens when the user clicks or submits.

**Difference between class and id?** Class for many elements, id for one element.

**What is Flexbox?** CSS layout for rows and columns. I used it for header, home, cards, gallery and two columns.

**What is responsive design?** Layout changes for phone and computer. I used a media query at 760px.

**What is an event?** An action like click or submit. `addEventListener` waits for it.

**What is a function?** A block of code with a name that we can call when needed. Example: `calculatePrice()` and `filterGallery()`.

**What is a variable?** A name that stores a value. Example: `var total = price * quantity;`

**What is a loop?** Code that repeats. I used `for` loops to check all photos and buttons.

**What is a condition?** `if / else` chooses what to do. Example: if category matches, show photo, else hide it.

**Why alt text?** If image fails, and for screen readers.

**Why script at end of body?** HTML loads first, so JavaScript can find elements.

**How does the filter work?** Button data-filter is compared with photo data-category. Matching photos stay, others get hide class.

**How does the calculator work?** Price from select value, multiplied by quantity, plus 200 per frame if checked.

**How does form validation work?** JavaScript checks name, phone length and service before showing success. `preventDefault` stops reload.

**What happens if JavaScript is off?** Content, photos and prices still show. Menu button, filter, lightbox, calculator and form checking will not work.

**Where do photos come from?** Free photos from Unsplash, saved in the images folder. Saving locally means the site works offline and does not depend on another website.

**How to change price?** Change the table text in HTML and the option value in the calculator select. Both must match.

**How to add a gallery photo?** Copy one figure block, change image src, alt, caption and data-category. No JavaScript change is needed because the loop finds all `.photo` elements.

**How to change shop colour?** Change brown `#5b3a29` in style.css.

## 7. How to run

Open `index.html` in a browser. No server and no install is needed.

Test:

1. Click menu links.
2. Make browser narrow, click Menu.
3. Click gallery filters.
4. Click a photo, close big photo.
5. Calculator: medium, quantity 3, frame checked = 810 birr.
6. Submit empty form = error. Fill form = success message.
