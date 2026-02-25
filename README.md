# Random Dog Image Generator

A simple, lightweight web application that displays random dog images using the Dog CEO API.

## Features

- Fetches random dog images from the Dog CEO API
- Displays images in a responsive grid layout
- Image preloading for smooth user experience
- One-click refresh to load new dog images
- Clean and modern UI design

## Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and responsive layout
- **JavaScript (ES6+)** - Async/await, Fetch API, DOM manipulation
- **Dog CEO API** - Free dog image API

## Project Structure

```
random-dog-2/
├── index.html      # Main HTML file
├── index.css       # Stylesheet
├── index.js        # JavaScript logic
└── README.md       # Project documentation
```

## How It Works

1. **Initial Load**: On page load, the app fetches a random dog image from the API
2. **Image Preloading**: Images are preloaded before display to ensure smooth rendering
3. **Display**: The image is appended to the dog container with proper styling
4. **Refresh**: Click the "New Dog +" button to reload the page and fetch a new image

## Code Highlights

### Image Preloading Function
```javascript
function preloadimage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = url;
    img.alt = "Random Dog Image";
    img.addEventListener("load", () => resolve(img));
    img.addEventListener("error", (err) => reject(err));
  });
}
```

### API Integration
- **Endpoint**: `https://dog.ceo/api/breeds/image/random`
- **Method**: GET
- **Response**: JSON object containing image URL

## Setup and Installation

1. Clone or download the repository
2. Open `index.html` in a web browser
3. No build process or dependencies required!

## Usage

- Open the application in your browser
- View the random dog image displayed
- Click the "New Dog +" button to see a different dog image
- The page will reload and fetch a new random image

## Browser Compatibility

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge (latest versions)
- Requires JavaScript enabled

## API Reference

This project uses the [Dog CEO API](https://dog.ceo/dog-api/):
- Free to use
- No authentication required
- Returns random dog images from various breeds

## Future Enhancements

- Add multiple images without page reload
- Implement breed selection filter
- Add favorite/save functionality
- Create image gallery with pagination
- Add loading spinner during fetch

## License

This project is open source and available for personal and educational use.

## Author

Created as a learning project to demonstrate:
- Async JavaScript
- API integration
- Promise handling
- DOM manipulation
- Responsive design
