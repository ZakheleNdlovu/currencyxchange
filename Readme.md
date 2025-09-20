# South African Rand (ZAR) Exchange Rate Viewer

A sleek, modern, and responsive single-page web application that displays live currency exchange rates based on the South African Rand (ZAR). It provides a user-friendly interface to view, search, filter, and sort exchange rates from around the world.


## ✨ Features

*   **Live Data:** Fetches and displays the latest exchange rates against the ZAR.
*   **Dynamic Stats:** Shows key statistics at a glance:
    *   Total number of currencies tracked.
    *   The strongest currency relative to the ZAR.
    *   The weakest currency relative to the ZAR.
    *   The exact time of the last data update.
*   **Interactive Table:**
    *   **Sorting:** Click on any table header (Currency, Currency Name, Exchange Rate) to sort the data in ascending or descending order.
    *   **Flags:** Displays country flags for easy identification of currencies.
*   **Powerful Filtering & Searching:**
    *   **Search:** Instantly find any currency by its code (e.g., `USD`) or name (e.g., `US Dollar`).
    *   **Category Filters:** Quickly view `All Currencies`, `Major Currencies`, or `African Currencies` with a single click.
*   **Auto-Refresh:** The exchange rate data automatically refreshes every 5 minutes to ensure you have the most current information.
*   **Responsive Design:** A beautiful and functional layout that works seamlessly on desktops, tablets, and mobile devices.
*   **Themed UI:** A visually appealing interface with a "glassmorphism" effect and a color scheme inspired by the South African flag.

## 🛠️ Technologies Used

*   **HTML5:** For the structure and content of the application.
*   **CSS3:** For styling, layout, responsiveness, and the modern UI theme.
    *   Flexbox and CSS Grid for layout.
    *   Media queries for responsive design.
*   **JavaScript (ES6+):** For all the application logic.
    *   **Fetch API:** To make asynchronous requests to the exchange rate API.
    *   **DOM Manipulation:** To dynamically create and update the UI.
    *   **Async/Await:** For handling asynchronous operations cleanly.

## 📊 Data Source

This project uses the free and open **Open Exchange Rates API (er-api)** to get live currency exchange data.

## 🚀 Getting Started

This is a front-end only project and requires no special installation or build steps.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/xchange.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd xchange
    ```

3.  **Open the `index.html` file:**
    Simply open the `index.html` file in your favorite web browser.

    > **Note:** For best results, it's recommended to serve the files using a local web server (like the Live Server extension for VS Code) to avoid any potential CORS issues, although it's not strictly necessary for this project's current setup.

## 💡 How It Works

1.  On page load (`DOMContentLoaded`), the `fetchData()` function is called.
2.  An API request is made to `https://open.er-api.com/v6/latest/ZAR`.
3.  The JSON response containing the rates is processed and transformed into a more usable array of objects.
4.  The `renderData()` function is called, which handles sorting, filtering, and searching based on the current user selections.
5.  The function then dynamically generates the HTML for the table rows and injects it into the DOM.
6.  Statistics in the header cards are also updated with the new data.
7.  Event listeners on the search bar, filter buttons, and table headers trigger the `renderData()` function to re-render the table with the appropriate data.
8.  A `setInterval` is set to call `fetchData()` every 5 minutes to keep the data fresh.


