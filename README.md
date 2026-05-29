# 🌌 VoidNav

A premium, hover-triggered animated navigation bar with a centered logo-drop and horizontal expansion. Built as a lightweight Web Component, compatible with **React, Next.js, Vue, Svelte, and Vanilla HTML**.

![License](https://img.shields.io/badge/license-CC--BY--NC--4.0-blue)
![NPM Version](https://img.shields.io/npm/v/void-nav)

## ✨ Features

*   **Cinematic Animation:** Logo drops from the top center and expands into a full navbar.
*   **Encapsulated Styles:** Uses Shadow DOM to ensure styles don't leak into your project.
*   **Customizable:** Easily change colors, logos, and links via attributes.
*   **Framework Agnostic:** Works everywhere browsers support Web Components.
*   **Smooth Exit:** Slides up elegantly when hovering away.

## 🚀 Installation

```bash
npm install void-nav
```

## 🛠 Usage

### 1. Import the library

In your main entry file (e.g., `main.js`, `_app.js`, or `index.html`):

```javascript
import 'void-nav';
```

### 2. Add the custom tag

```html
<void-nav 
  logo="path/to/your-logo.png" 
  color="#a855f7" 
  label="My Project"
  links='[
    {"text": "Home", "url": "/"},
    {"text": "Rankings", "url": "#rankings"},
    {"text": "Guide", "url": "https://docs.example.com"}
  ]'>
  
  <!-- Optional: Add elements to the right side of the navbar -->
  <div slot="right">
    <button>Join Discord</button>
  </div>
  
</void-nav>
```

## ⚙️ Attributes

| Attribute | Description | Default |
| :--- | :--- | :--- |
| `logo` | URL to your logo image (circular is best) | `icon.png` |
| `color` | Primary brand color (for the label text) | `#a855f7` |
| `label` | The brand name shown next to the logo | `VoidNav` |
| `links` | JSON string of objects with `text` and `url` | `[]` |

## 🔒 License

Licensed under **Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)**.
Basically: Feel free to use it for personal projects, but don't sell it or use it for commercial gain without permission.

---
Made with ❤️ by [frqme](https://github.com/Frqmelikescheese)
