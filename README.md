# 🎵 MusicMix - Professional Music Discovery

![Badge](https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android)
![Badge](https://img.shields.io/badge/Tech-React_Native-61DAFB?style=for-the-badge&logo=react)
![Badge](https://img.shields.io/badge/API-Spotify_Official-1DB954?style=for-the-badge&logo=spotify)
![Badge](https://img.shields.io/badge/Style-Professional_Dark-121212?style=for-the-badge)

**MusicMix** is a premium mobile application built with React Native that delivers a professional music discovery experience. Powered by the official **Spotify Web API**, it features a sleek client-side authenticator, rich metadata display, and a seamless in-app web player.

The UI is meticulously crafted to mirror industry-leading aesthetics, featuring a "Professional Dark" theme with high-fidelity album artwork and interactive gradient animations.

---

## ✨ Features

### 🎧 Professional Audio Experience
-   **Spotify Integration**: Securely connects via Client Credentials Flow to fetch real-time global catalog data.
-   **Smart Search**: Instantly find tracks, artists, and albums with rich results.
-   **In-App Playback**: A custom-built **WebView Player** allows listening to full tracks without ever leaving the app.

### 🎨 Premium UI/UX
-   **Dark Mode**: Immersive `#121212` background with `#1DB954` (Spotify Green) accents.
-   **Gradient Layouts**: Custom `LinearGradient` components for a modern, depth-filled aesthetic.
-   **High-Res Typography**: Polished layout using proper spacing, explicit tags, and tailored font weights.

---

## 📸 Screenshots

| Home Discovery | Player Interface | In-App Browser |
|:---:|:---:|:---:|
| <img src="src/assets/image1.png" width="200" /> | <img src="src/assets/image2.png" width="200" /> | *(Add Browser Screenshot)* |

---

## 🛠 Tech Stack

-   **Core**: React Native (0.76+), TypeScript
-   **Navigation**: React Navigation (Stack)
-   **Networking**: Axios (with Interceptors for Auto-Auth)
-   **UI**: `react-native-linear-gradient`, `lucide-react-native`
-   **Browser**: `react-native-webview`

---

## 🚀 Getting Started

### Prerequisites
-   Node.js & npm
-   Android Studio (Emulator)
-   Spotify Developer Keys (Client ID & Secret)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/musicmix.git
    cd MusicMix
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Credentials**
    Update `src/services/spotifyAuth.ts` with your keys:
    ```typescript
    const CLIENT_ID = 'your_client_id';
    const CLIENT_SECRET = 'your_client_secret';
    ```

4.  **Run on Android**
    ```bash
    npm run android
    ```

---

## 🔒 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ by <b>Shashwat</b> using <b>React Native</b>
</p>
