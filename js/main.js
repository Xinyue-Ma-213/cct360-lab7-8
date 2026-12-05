// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Xinyue's Campus Cafe";
const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

// Toggle the note and update the button text and accessibility state.
noteBtn.addEventListener("click", function () {
  const isHidden = note.classList.toggle("d-none");

  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});
const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

// Switch the theme and update the button text and accessibility state.
themeBtn.addEventListener("click", function () {
  const isDark = html.getAttribute("data-bs-theme") !== "dark";

  html.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(isDark));
});
// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return `$${price}`;
  }
}
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="card-title h5">${item.title}</h2>
          <p class="card-text">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button
            type="button"
            class="btn btn-outline-primary save-btn"
            data-id="${item.id}"
            aria-label="Save ${item.title}"
            aria-pressed="false"
          >Save</button>
        </div>
      </div>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");
const savedCount = document.querySelector("#savedCount");


tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const isSaved = button.classList.toggle("is-saved");

  button.textContent = isSaved ? "Saved" : "Save";
  const item = items.find(item => String(item.id) === button.dataset.id);
button.setAttribute(
  "aria-label",
  `${isSaved ? "Unsave" : "Save"} ${item.title}`
);
  button.setAttribute("aria-pressed", String(isSaved));

  savedCount.textContent =
    tourList.querySelectorAll(".save-btn.is-saved").length;
});