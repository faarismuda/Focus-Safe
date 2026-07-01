# Focus-Safe Input Filter

A powerful and lightweight Google Chrome extension designed to prevent websites from aggressively detecting, blocking, or tracking sensitive keyboard inputs like modifier keys and system shortcuts.

## Description

Many modern web applications use aggressive JavaScript event listeners to hijack user inputs, prevent default browser behaviors, or track user keyboard activity. This can interfere with accessibility tools, custom system shortcuts, and general user privacy. 

Focus-Safe Input Filter works by intercepting these key events at the document level before the website's scripts can process them. It acts as a shield, ensuring that your essential modifier keys and system shortcuts remain under your control.

## Key Features

*   **Granular Control**: Toggle the blocking of individual keys including Tab, Print Screen, Shift, Control, Alt, and Meta (Windows/Command).
*   **Custom Blocks**: Add specific letters (e.g. `a;b;c`) or numbers (e.g. `1;2;3`) to block custom key inputs.
*   **Global Master Switch**: Quickly enable or disable the entire extension with a single click.
*   **Instant Application**: Changes made in the extension popup apply immediately to your active tabs without requiring a page refresh.
*   **Privacy First**: Operates entirely locally. No data is sent to external servers, and settings are saved securely in your browser's local storage.
*   **Performance Optimized**: Built with Vanilla JavaScript, HTML, and CSS. No heavy frameworks, ensuring zero impact on your browser's performance.

## Installation

Currently, this extension can be installed manually as an unpacked extension.

1.  Clone this repository or download the source code as a ZIP file.
    ```bash
    git clone https://github.com/yourusername/Focus-Safe-Input-Filter.git
    ```
2.  Open Google Chrome and navigate to `chrome://extensions/`.
3.  Enable **Developer mode** by toggling the switch in the top right corner.
4.  Click on the **Load unpacked** button.
5.  Select the directory where you cloned or extracted the source code.
6.  The extension is now installed and ready to use!

## Usage

1.  Click the Focus-Safe Input Filter icon in your Chrome toolbar.
2.  Use the **Master Toggle** to turn the extension on or off.
3.  Use the individual switches under **Block Keys** to customize which specific keys you want to shield from website scripts.
4.  The settings are saved automatically.

## Technologies Used

*   Manifest V3
*   Vanilla JavaScript
*   HTML5
*   CSS3 (Custom Dark Mode Theme)
*   Chrome Storage API

## Contributing

Contributions are welcome! If you have ideas for new features, bug fixes, or improvements, please feel free to open an issue or submit a pull request.

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## License

Distributed under the MIT License. See `LICENSE` for more information.
