# GitHub 3D Visualizer

A stunning 3D visualization of GitHub contribution graphs. Turn your coding activity into a vibrant cityscape!

![GitHub 3D Visualizer Demo](public/demo-screenshot.png)
*(Note: You may want to add a screenshot here)*

## 🚀 Features

- **3D City Generation**: Visualizes your GitHub contribution data as a 3D city where each building represents a day's activity.
- **Interactive View**: Fully interactive 3D scene with orbit controls (zoom, pan, rotate).
- **Theme Support**: Toggle between Light and Dark modes to suit your preference.
- **Image Export**: Download high-quality PNG images of your contribution city.
- **Real-time Data**: Fetches live data from GitHub using the [GitHub Contributions API](https://github-contributions-api.jogruber.de/).

## 🛠️ Tech Stack

- **[React](https://react.dev/)**: UI library for building the interface.
- **[Vite](https://vitejs.dev/)**: Next Generation Frontend Tooling.
- **[Three.js](https://threejs.org/)**: JavaScript 3D library.
- **[@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)**: React renderer for Three.js.
- **[@react-three/drei](https://github.com/pmndrs/drei)**: Useful helpers for react-three-fiber.

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/githubvis.git
    cd githubvis
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

## 🏃‍♂️ Usage

1.  **Start the development server**
    ```bash
    npm run dev
    ```

2.  **Open in browser**
    Navigate to `http://localhost:5173` (or the URL shown in your terminal).

3.  **Generate City**
    - Enter a GitHub username (e.g., `torvalds`, `gaearon`).
    - Press **Enter** or click **Generate**.
    - Explore your contribution city!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
