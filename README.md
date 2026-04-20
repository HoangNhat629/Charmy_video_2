 # YTB

 YTB is a React-based video browsing application that mimics a simplified YouTube experience. It lets users search for videos, browse recommended content, and view basic channel and video details from an API-backed frontend.

 ## Features

 - Search for videos using keywords
 - Browse trending or recommended video feeds
 - View video details and related content
 - Explore channel information and channel-specific videos
 - Responsive layout for desktop and mobile screens

 ## Technologies

 - React
 - JavaScript
 - CSS
 - Axios for API requests
 - Context or state management for store handling

 ## Installation

 1. Clone the repository or copy the source code.
 2. Open a terminal in the project root.
 3. Install dependencies:

 ```bash
 npm install
 ```

 ## Running the App

 Start the development server:

 ```bash
 npm start
 ```

 Then open `http://localhost:3000` in your browser.

 ## Project Structure

 - `src/` - main application source code
 - `src/components/` - UI components for pages, cards, navigation, and search
 - `src/utils/` - API helper modules and constants
 - `src/styles/` - CSS styles for loader, pages, and tooltips

 ## Notes

 - The app relies on a video data API; ensure API keys and endpoints are configured correctly in `src/utils/api.js` or `src/utils/fetchFromAPI.js`.
 - Update the `axiosConfig` or request settings if you change the API provider.

 ## License

 This project is provided as-is.
