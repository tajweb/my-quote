# My Daily Quotes

A minimalist Chrome extension that displays inspiring quotes when you open a new tab.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue)
![Version](https://img.shields.io/badge/version-1.0-green)

## 🌟 Features

- **Minimalist design** — black background, white text, no distracting elements
- **Flexible update frequency** — choose how often you want to see new quotes:
    - Every time you open a new tab
    - Every hour
    - Every day
    - Every week
    - Every month
- **Quote management** — add, edit, and delete your own quotes
- **Multi-line support** — use line breaks for better formatting
- **Multilingual** — works with any language (defaults: Russian, English, Tajik)

## 📸 Screenshot

```
┌─────────────────────────────────────────┐
│                                      ⚙️  │
│                                         │
│                                         │
│    The best time to plant a tree was    │
│            20 years ago.                │
│      The second best time is now.       │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

## 🚀 Installation

### Method 1: From Source

1. Download or clone the repository:
```bash
git clone https://github.com/tajweb/my-quotes.git
```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable **Developer mode** in the top right corner

4. Click **Load unpacked**

5. Select the extension folder

6. Done! Open a new tab and enjoy your quotes

## 📁 Project Structure

```
my-quotes/
├── manifest.json      # Extension configuration
├── newtab.html        # New tab page HTML
├── newtab.js          # Application logic
└── README.md          # Documentation
```

## ⚙️ Usage

### Viewing Quotes
Simply open a new tab — the quote will appear automatically.

### Settings
1. Click the **⚙️** icon in the top right corner
2. A sidebar will open with settings

### Changing Update Frequency
In the sidebar, select your desired frequency from the dropdown:
- **Every time** — new quote on every tab open
- **Every hour** — quote changes every hour
- **Every day** — one quote for the whole day
- **Every week** — one quote per week
- **Every month** — one quote per month

### Adding a Quote
1. Open settings (⚙️)
2. Enter your quote text in the text area
3. Click **➕ Add**

💡 Tip: Press Enter to create multi-line quotes

### Editing a Quote
1. Open settings
2. Click **✏️ Edit** next to the quote
3. Make your changes in the dialog
4. Click OK

### Deleting a Quote
1. Open settings
2. Click **🗑 Delete** next to the quote
3. Confirm deletion

## 🎨 Customization

You can easily change the appearance by editing CSS in `newtab.html`:

```css
body {
    background: #000;  /* Background color */
    color: #fff;       /* Text color */
}

.quote {
    font-size: 28px;   /* Quote font size */
}
```

## 🔧 Technologies

- Vanilla JavaScript (no frameworks)
- LocalStorage for data persistence
- Chrome Extension Manifest V3

## 📝 Default Quotes

The extension comes with three quotes:

- 🇷🇺 **Russian**: "Будь собой — остальные роли уже заняты." (Be yourself — all other roles are taken.)
- 🇬🇧 **English**: "The best time to plant a tree was 20 years ago. The second best time is now."
- 🇹🇯 **Tajik**: "Рӯзи нав — умеди нав. Баҳори нав — зиндагии нав." (New day — new hope. New spring — new life.)

## 💡 Future Ideas

- [ ] Theme options (light/dark)
- [ ] Export/import quotes
- [ ] Quote categories
- [ ] Random backgrounds or gradients
- [ ] Chrome Sync integration
- [ ] Quote view statistics

## 👨‍💻 Author

Made with ❤️ for daily inspiration

---

**Like this extension?** Give it a ⭐ on GitHub!