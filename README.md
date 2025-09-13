# WhatsApp Automation Dashboard

A modern React dashboard for sending WhatsApp messages, managing campaigns, uploading media, and tracking delivery analytics. Built with Vite, React, and Framer Motion.

## Features

- **Dashboard Analytics:** Visualize message delivery stats with charts.
- **Send Single Message:** Quickly send a WhatsApp message to one number.
- **Bulk Upload:** Send messages to multiple numbers at once.
- **Media Upload:** Send images or videos with captions.
- **Campaigns:** Save and manage campaigns locally.
- **Activity Logs:** View, search, filter, and export logs (CSV).
- **Responsive UI:** Clean, dark-themed interface with sidebar navigation.
- **Notifications:** Toast feedback for actions and errors.

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com/)
- [React Toastify](https://fkhadra.github.io/react-toastify/)
- [Recharts](https://recharts.org/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [File Saver](https://github.com/eligrey/FileSaver.js)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```sh
git clone https://github.com/yourusername/whatsapp-frontend.git
cd whatsapp-frontend
npm install
```

### Development

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```sh
npm run build
```

### Preview Production Build

```sh
npm run preview
```

### Lint

```sh
npm run lint
```

## Project Structure

```
.gitignore
eslint.config.js
index.html
package.json
README.md
vite.config.js
public/
  vite.svg
src/
  api.js
  App.jsx
  main.jsx
  assets/
    react.svg
  components/
    BulkUpload.jsx
    Campaigns.jsx
    Dashboard.jsx
    Layout.jsx
    LogModal.jsx
    Logs.jsx
    MediaUpload.jsx
    Navbar.jsx
    SendForm.jsx
    ui/
      Card.jsx
  context/
    LogsContext.jsx
```

## API Integration

Update `API_BASE` in [`src/api.js`](src/api.js) to match your backend URL.

Endpoints expected:
- `/send` (POST): Send single message
- `/send-bulk` (POST): Send bulk messages
- `/send-bulk-media` (POST): Send bulk media

## Customization

- Edit [`src/components/Campaigns.jsx`](src/components/Campaigns.jsx) for advanced campaign features.
- Style and layout can be customized in [`src/components/Layout.jsx`](src/components/Layout.jsx).

## License

MIT

---

> **Note:** This project is for educational/demo purposes. Use responsibly and comply