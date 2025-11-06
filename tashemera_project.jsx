# Vite React Project: تشميرة

Below is a complete ready-to-run Vite + React project.  
You can copy this whole structure into your machine and run it directly.

---
## 📁 Project Structure
```
تشـميرة/
 ├─ index.html
 ├─ package.json
 ├─ vite.config.js
 ├─ /src
 │   ├─ App.jsx
 │   ├─ main.jsx
 │   └─ index.css
 └─ /public
```
---

## 📄 package.json
```json
{
  "name": "tashmeera",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy": "gh-pages -d dist"
  },
  "dependencies": {
    "lucide-react": "^0.453.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "gh-pages": "^6.1.1",
    "vite": "^5.2.0"
  }
}
```

---
## 📄 vite.config.js
```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/tashmeera/" // اسم المستودع في GitHub
});
```

---
## 📄 index.html
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>تشميرة</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---
## 📄 src/main.jsx
```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---
## 📄 src/index.css
```css
body {
  margin: 0;
  background: #111;
  color: white;
  font-family: Arial, sans-serif;
}
```

---
## 📄 src/App.jsx  
(ضع هنا الكود الطويل اللي أعطيتني — وألصقه داخل هذا الملف)

```jsx
import React, { useState, useEffect } from "react";
import {
  Plus,
  Minus,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Check,
} from "lucide-react";

// ضع الكود الكامل هنا

export default function App() {
  return (
    <div>
      {/* محتوى تطبيقك */}
    </div>
  );
}
```

---

## ✅ طريقة التشغيل
```
npm install
npm run dev
```
ثم افتح:
```
http://localhost:5173
```

## ✅ طريقة الرفع على GitHub Pages
```
npm run build
npm run deploy
```

إذا تبي أضيف الكود الكامل داخل App.jsx أو أبني لك تصميم أفضل — قول لي. 💚🔥
