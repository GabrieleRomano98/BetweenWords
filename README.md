# BetweenWords

A fun and challenging word guessing game where players must find the secret word by guessing words that fall alphabetically between two given extremes.

This app is published at [this link](https://gabrieleromano98.github.io/BetweenWords/) and the game can be played!

## 🎮 How to Play

1. **Start the Game**: Click the "Start Game" button to begin
2. **Guess Words**: Enter words that you think fall alphabetically between the two displayed words
3. **Get Feedback**: 
   - **Valid words** will narrow down the range and become new boundaries
   - **Invalid words** will shake the boundaries and show red feedback
   - **Correct word** triggers a celebration animation!
4. **Win**: Keep narrowing down until you guess the exact secret word

## ✨ Features

- **Multi-language Support**: Play in Italian, English, or French
- **Fully Animated**: Smooth transitions, shaking feedback, and celebration effects
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Restart Anytime**: Easy restart functionality with confirmation dialog
- **Help System**: Built-in instructions accessible anytime
- **Smart Validation**: Real-time word validation using dictionary APIs

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/abaco-zuzzurellone.git
   cd abaco-zuzzurellone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to play the game!

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode with hot reloading enabled.

### `npm test`
Launches the test runner in interactive watch mode.
(no tests are available at this moment)

### `npm run build`
Builds the app for production, optimizing for best performance.

### `npm run eject`
⚠️ **One-way operation!** Removes Create React App abstraction for full customization.

## 🏗️ Built With

- **React** - Frontend framework
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling and animations
- **Google Fonts** - Knewave typography
- **FlatIcon** - Flag icons for language selection
- **FreeDictionary API** - Word validation

## 🎨 Game Components

- **TopBar**: Navigation with restart and help functions
- **Game**: Main gameplay area with word input and boundaries
- **Extreme**: Animated word boundary components with flip/shake effects
- **LanguageSelector**: Multi-language support with flag icons
- **RestartForm**: Confirmation dialog for game restart
- **StartPage**: Initial game screen with language selection

## 🌟 Technical Highlights

- **Smooth Animations**: CSS transitions and keyframe animations
- **Real-time Validation**: Asynchronous dictionary API calls
- **Responsive Layout**: Flexbox-based responsive design
- **State Management**: React hooks for game state
- **Component Architecture**: Modular, reusable components
- **Error Handling**: Graceful handling of network requests

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Word lists from [Top 10000 Words](https://www.top10000words.com/)
- Dictionary validation via [Free Dictionary API](https://dictionaryapi.dev/)
- Icons from [FlatIcon](https://www.flaticon.com/)
- Typography by [Google Fonts](https://fonts.google.com/)

## 🐛 Bug Reports & Feature Requests

Found a bug or have an idea for improvement? Please open an issue on GitHub!

---

**Happy word guessing! 🎉**
