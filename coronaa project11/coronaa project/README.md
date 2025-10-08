# 🦠 COVID-19 Stats Viewer

A simple and responsive **web app** that lets users view **live COVID-19 statistics** for any country using the [RapidAPI COVID-193 API](https://rapidapi.com/api-sports/api/covid-193/).

---

## 📋 Features

- Search by **country name**
- Displays:
  - Active cases  
  - New cases today  
  - Total recovered  
  - Total confirmed  
  - Total deaths  
  - Total tests done
- Clean card-based UI
- Error handling for invalid or missing countries

---

## 🖼️ Screenshot

![Screenshot](./screenshort/Screenshot%20.png);  

---

## 🧰 Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (Fetch API)**
- **RapidAPI COVID-193 API**

---

## 📂 Project Structure

```
project-folder/
│
├── index.html
├── covid.png
│
├── css/
│   └── style.css
│
└── js/
    └── script.js
```

---

## ⚙️ Setup Instructions

1. **Clone or download** this repository.
2. Open the folder in **VS Code** (recommended).
3. Make sure the folder structure matches the above.
4. In `index.html`, verify that the script path is correct:
   ```html
   <script src="./js/script.js"></script>
   ```
5. In `script.js`, insert your own **RapidAPI key** if needed:
   ```js
   "x-rapidapi-key": "YOUR_API_KEY_HERE"
   ```
6. Start a local server (to avoid CORS issues):
   - If using VS Code → Right-click `index.html` → “Open with Live Server”
   - Or in terminal:
     ```bash
     python -m http.server
     ```
7. Open your browser and visit:
   ```
   http://localhost:8000
   ```

---

## 🧪 How to Use

1. Type a country name (e.g. `India`, `USA`, `Brazil`) in the input box.
2. Click **Show Stats**.
3. The app will display the latest COVID-19 data for that country.

---

## 💡 Notes

- The app uses the **RapidAPI COVID-193** endpoint:
  ```
  https://covid-193.p.rapidapi.com/statistics?country={country}
  ```
- Internet connection is required.
- Some countries may not have recent data available.