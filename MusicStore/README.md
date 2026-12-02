## MusicStore

MusicStore is a team project for Midterm 2 in Fundamentals of Web Technologies (CSS 2001). The site lets visitors browse musical instruments, explore beginner lessons, and complete a demonstration consultation form.

## Team Members and Midterm 2 Features

| Team Member | Page | Feature 1 | Feature 2 | JavaScript Files |
| --- | --- | --- | --- | --- |
| Kirsanova Natalia | Main | R1 — Burger Menu | Image Slider | `common.js`, `main.js` |
| Abdikerim Yersultan | Store | R3 — Dynamic Cards with Search and Filter | Sorting | `store.js` |
| Zhaksygul Adil | Learn | Tabs | Accordion | `learn.js` |
| Bekzhan Omirbek | About | R4 — Form Validation | R2 — Dark / Light Theme | `about.js`, `common.js` |

The Burger Menu and Dark / Light Theme work on all four pages. The selected theme is saved in local storage. Each student is expected to make at least three meaningful commits for their JavaScript work in the team repository.

## Additional Functionality

- **Instrument Finder — Kirsanova Natalia.** Recommends an instrument based on experience level and preferred genre.
- **Automatic Slideshow — Kirsanova Natalia.** Advances every five seconds and pauses on hover. The slider also supports buttons, arrow keys, and slide indicators.
- **Reset Filters and Product Counter — Abdikerim Yersultan.** Resets the search, category, and sort order. The counter shows how many products match the current selection.
- **Practice Timer and Saved Instrument Selection — Zhaksygul Adil.** The timer offers 5-, 10-, and 15-minute sessions with pause and reset controls. Local storage restores the last instrument selection, while a direct instrument link takes priority.
- **Live Form Validation and Character Counter — Bekzhan Omirbek.** The demo form checks fields when they lose focus and on submission. It requires an instrument selection, a date from today onward, and a name containing at least two English, Russian, or Kazakh letters. Spaces, hyphens, and apostrophes are allowed. The counter tracks the 300-character message limit. A valid submission clears the form. Form data stays in the browser.

## Bonus Feature

The Store loads eight product records from `data/items.json` using the Fetch API and `async/await`, then builds the catalogue cards in JavaScript. It displays a loading message during the request. If the request fails, it renders the matching backup data from `js/data.js` and enables the catalogue controls.

**Responsible student:** Abdikerim Yersultan.

## Technologies Used

- HTML5
- CSS3
- Tailwind CSS
- Vanilla JavaScript
- JSON
- Fetch API
- LocalStorage

## Project Structure

```text
MusicStore/
├── index.html
├── main.html
├── store.html
├── learn.html
├── about.html
├── musicstore.css
├── js/
│   ├── common.js
│   ├── main.js
│   ├── data.js
│   ├── store.js
│   ├── learn.js
│   ├── about.js
│   └── tailwind.js
├── data/
│   └── items.json
├── img/
└── README.md
```

## How to Run

1. Open the `MusicStore` folder in VS Code.
2. Right-click `main.html` and select **Open with Live Server**. With Python installed, you can instead run `python -m http.server 8000` from the project folder and open `http://localhost:8000/main.html`.

You can also open `index.html` or `main.html` directly. In `file://` mode the catalogue uses the backup data without sending a request. To demonstrate the Fetch API bonus, use a local HTTP server or GitHub Pages.

Publish the contents of `MusicStore/` with `index.html` at the root of the published folder. The entry page opens `main.html` and also provides a direct link. Keep `js/`, `data/`, and `img/` beside the HTML files.
