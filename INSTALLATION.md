# 🚀 EcoGenesis Installation & Setup Guide

## Quick Start (No Installation Required)

**EcoGenesis** is a **standalone HTML5 game** that requires no installation, build process, or external dependencies. You can play it immediately by opening a single file.

### Method 1: Direct File Opening (Easiest)

1. **Download or clone** the EcoGenesis folder
2. **Navigate** to the folder in your file explorer
3. **Double-click** `index.html` to open it in your default browser
4. **Start playing!** The game will load and run immediately

**Note:** Some browsers may require a local server for certain features. If you experience issues, use Method 2.

### Method 2: Using a Local Web Server

If the game doesn't load properly, run it through a local web server:

#### On Windows (PowerShell):
```powershell
cd path\to\EcoGenesis
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

#### On macOS/Linux (Terminal):
```bash
cd path/to/EcoGenesis
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

#### Using Node.js (if installed):
```bash
cd path/to/EcoGenesis
npx http-server
```

#### Using PHP (if installed):
```bash
cd path/to/EcoGenesis
php -S localhost:8000
```

## System Requirements

### Minimum Requirements
- **Browser:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **RAM:** 512 MB
- **Disk Space:** 5 MB
- **Internet:** Not required (fully offline)

### Recommended Requirements
- **Browser:** Latest version of Chrome, Firefox, or Edge
- **RAM:** 2 GB or more
- **GPU:** Dedicated graphics card (for smooth 60 FPS)
- **Screen Resolution:** 1920x1080 or higher

## Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Google Chrome | 90+ | ✅ Fully Supported |
| Mozilla Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Microsoft Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |
| Internet Explorer | Any | ❌ Not Supported |

## Troubleshooting

### Issue: Game doesn't load
**Solution:** Use Method 2 (local web server) instead of opening the file directly.

### Issue: Game runs slowly (low FPS)
**Solution:** 
- Close other browser tabs
- Update your graphics drivers
- Use a different browser
- Reduce other background applications

### Issue: Controls don't respond
**Solution:**
- Click on the game canvas to ensure it has focus
- Check that NumLock is not interfering with arrow keys
- Try using WASD keys instead of arrow keys

### Issue: Error messages in console
**Solution:**
- Open browser console (F12)
- Check for specific error messages
- Verify all files are in the correct directories
- Try clearing browser cache and reloading

### Issue: UI elements not showing
**Solution:**
- Ensure CSS file is loaded (check in Network tab)
- Try a different browser
- Verify the `css/style.css` file exists

## File Structure Verification

Before running the game, verify that your folder structure looks like this:

```
EcoGenesis/
├── index.html
├── README.md
├── INSTALLATION.md
├── css/
│   └── style.css
└── js/
    ├── engine.js
    ├── world.js
    ├── player.js
    ├── ecosystem.js
    ├── ui.js
    └── main.js
```

If any files are missing, the game may not run properly.

## Performance Tips

### For Better Performance:
1. **Close unnecessary browser tabs** to free up RAM
2. **Use a modern browser** (Chrome or Firefox recommended)
3. **Update your browser** to the latest version
4. **Disable browser extensions** that might interfere
5. **Play in fullscreen** for immersive experience
6. **Use a wired internet connection** (if using online version)

### For Slower Computers:
1. Reduce browser zoom level (Ctrl/Cmd + minus)
2. Close other applications
3. Use Firefox instead of Chrome (lighter on resources)
4. Disable background animations in OS settings

## Advanced Setup

### Running on a Network

To play the game on other devices on your network:

1. Find your computer's IP address:
   - **Windows:** `ipconfig` in Command Prompt
   - **macOS/Linux:** `ifconfig` in Terminal

2. Start the server (see Method 2)

3. On another device, open: `http://YOUR_IP:8000`

### Deploying Online

To host EcoGenesis on a web server:

1. Upload all files to your web hosting service
2. Ensure the file structure is preserved
3. Open the domain in your browser

**Recommended Hosting Services:**
- GitHub Pages (free, static hosting)
- Netlify (free, easy deployment)
- Vercel (free, optimized for web apps)
- AWS S3 (paid, scalable)

## Getting Help

If you encounter issues:

1. **Check the README.md** for gameplay instructions
2. **Review the console** (F12) for error messages
3. **Verify file structure** matches the expected layout
4. **Try a different browser** to isolate issues
5. **Clear browser cache** and reload

## Next Steps

- **Read README.md** for gameplay instructions
- **Play the game** and explore the ecosystem
- **Experiment** with different strategies
- **Check console logs** to learn about the game systems

---

**Enjoy EcoGenesis! 🌿**

