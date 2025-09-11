# 🎉 Happy Birthday – Production-Ready Web App

Clean, modern, and accessible birthday celebration site with gallery, game, music player, and confetti. Built with semantic HTML, Tailwind CSS (CDN), and lightweight JS.

## ✨ Features

### 🎨 Visual & Motion
- **Tailwind CSS** responsive layout
- **Typewriter greeting** using Typed.js
- **3D card flips** with sparkles
- **Confetti** on load, card flip, and game win (canvas-confetti)
- **Animated cake** with candle

### 🎵 Interactions
- **Flip cards** with keyboard support
- **Make a Wish** button triggers effects
- **Keyboard shortcuts**: Space (wish), 1–4 (flip cards)
- **Touch-friendly**: Works great on mobile

### 🎁 Birthday Cards
1. **Birthday Wish**: Special birthday message
2. **Special Memories**: Reminiscing about shared moments
3. **Future Dreams**: Wishes for the coming year
4. **Personal Message**: Heartfelt personal message

### 🎪 Components
- **Gallery**: Glide.js carousel with lazy-loading
- **Game**: Balloon-pop, mobile-friendly, accessible
- **Music Player**: Custom controls, autoplay after gesture, volume + seek

## 🚀 Run & Deploy

1. Open `index.html` in a modern browser. Internet required for CDNs.
2. Interact with cards, play the game, and enjoy the music player.

### Vercel
This repo includes `vercel.json` for static hosting and caching.

Deploy:

```bash
vercel --prod
```

## 🎨 Customization

### Personalizing the Birthday Person
Edit `index.html`:

```html
<h2 class="person-name">Dear Friend</h2>
<p class="person-subtitle">Today is your special day! 🎉</p>
```

### Customizing Card Messages
Each card has customizable content in the `index.html`:

```html
<!-- Card 1: Birthday Wish -->
<div class="card" data-card="1">
    <div class="card-front">
        <div class="card-icon">🎁</div>
        <h4>Birthday Wish</h4>
        <p>Click to see your special message</p>
    </div>
    <div class="card-back">
        <h4>Happy Birthday!</h4>
        <p>Your custom message here...</p>
        <div class="card-decoration">✨</div>
    </div>
</div>
```

### Changing Colors and Themes
Use Tailwind utility classes or edit `styles.css` gradients:

```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adding More Cards
Copy a card block and increment `data-card`:

```html
<div class="card" data-card="5">
    <!-- Your new card content -->
</div>
```

## 🎯 Browser Compatibility

- ✅ Chrome, Edge, Firefox, Safari (mobile + desktop)

## 📱 Mobile Features

- Touch-friendly interactions
- Responsive design
- Optimized animations for mobile
- Swipe gestures supported

## 🎵 Audio
- Autoplay after first gesture (browser policy compliant)
- Volume and seek controls

## 🔧 Technical Details

### Technologies Used
- **HTML5** semantic structure
- **Tailwind CSS (CDN)** for layout
- **Glide.js**, **Typed.js**, **canvas-confetti**
- **Modern JS (ES6+)**

### Performance & Accessibility
- Lazy-loaded images, preconnect for fonts
- Static asset caching via `vercel.json`
- Semantic landmarks, ARIA labels, keyboard navigation, skip link

## 🎪 Easter Eggs

1. **Secret Animation**: Click the birthday cake icon 5 times
2. **Keyboard Shortcuts**: Use number keys 1-4 to flip cards
3. **Space Bar**: Press space to trigger the wish effect

## 📝 License

This project is open source and available under the MIT License.

## 🎉 Happy Birthday!

Enjoy creating beautiful birthday celebrations with this interactive webpage! 

---

**Made with ❤️ for special birthday moments** 