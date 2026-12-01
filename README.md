# Calculator

A lightweight, responsive calculator inspired by the iPhone Calculator app. Built with plain HTML, CSS, and JavaScript—no frameworks, dependencies, or build tools required.

## Features

- Familiar, dark iPhone-inspired interface
- Responsive layout for desktop and mobile screens
- Addition, subtraction, multiplication, and division
- Decimal input, sign toggle, and percentage calculations
- Clear and backspace controls
- Repeated-equals behavior
- Keyboard support
- Accessible button labels, visible keyboard focus, and a live-updating display
- Division-by-zero and invalid-result handling
- Respects the operating system's reduced-motion preference

## Getting Started

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/rishav-raj/calculator.git
   ```

2. Open the project folder and launch `index.html` in a browser.

The calculator is entirely static, so you can also download the files and open `index.html` directly. No installation or build step is needed.

## Keyboard Controls

| Key | Action |
| --- | --- |
| `0`–`9` | Enter a digit |
| `.` | Enter a decimal point |
| `+`, `-`, `*`, `/` | Choose an operation |
| `Enter` or `=` | Calculate |
| `%` | Apply percentage |
| `Backspace` | Remove the last entered character |
| `Escape` or `Delete` | Clear |

## Project Structure

```text
calculator/
├── index.html   # Calculator markup and accessible controls
├── style.css    # Responsive layout and visual styling
├── script.js    # Calculator state, operations, and keyboard input
└── README.md    # Project documentation
```

## Publish with GitHub Pages

You can host the calculator for free with GitHub Pages:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/(root)` folder, then save.
5. After GitHub Pages finishes deploying, open the URL shown in the Pages settings.

## Built With

- HTML
- CSS
- JavaScript

## License

No license has been specified yet. Add a `LICENSE` file before redistributing this project if you want to grant others explicit reuse rights.
