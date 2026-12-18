# iPod Using React

An interactive iPod simulator built using React class components, inspired by the classic Apple iPod. The application recreates the iPod interface, rotating click wheel, menu navigation and music playback functionality.

## Live Demo

https://ipod-using-react-project-zeta.vercel.app/

The application is deployed and hosted on Vercel.

## Features

- Classic iPod-inspired user interface.
- Interactive rotating wheel using Pointer Events.
- Clockwise and anti-clockwise menu navigation.
- Circular navigation between menu options.
- Center button for selecting menu options.
- Menu button for navigating back to previous screens.
- Dynamic menu highlighting and preview images.
- Music player with audio playback.
- Play, pause, next and previous song functionality.
- Automatic playback of the next song when the current song ends.
- Dynamic song progress bar with elapsed time and total duration.
- Circular navigation between songs.

## Technologies Used

- React.js (Class Components)
- JavaScript (ES6+)
- HTML5
- CSS3
- CSS Modules
- Font Awesome
- Pointer Events API
- HTML5 Audio API

## Component Architecture

```text
App
 └── Ipod
      ├── Display
      │    ├── Menu
      │    └── Screen
      │         └── MusicPlayer
      └── Wheel
```

| Component | Responsibility |
|---|---|
| Ipod | Manages shared state, menu navigation and music controls. |
| Display | Manages the display layout and conditional rendering of components. |
| Menu | Displays menu options and highlights the selected option. |
| Screen | Displays preview images, full-screen content and the music player. |
| MusicPlayer | Handles audio playback, song information, duration and progress. |
| Wheel | Handles wheel rotation, pointer events and button interactions. |

## How to Use

- **Rotate the wheel:** Click and drag around the empty area of the wheel to navigate through menu options.
- **Center button:** Select the highlighted menu option.
- **Menu button:** Return to the previous menu.
- **Next button:** Play the next song.
- **Previous button:** Play the previous song.
- **Play/Pause button:** Pause or resume the current song.

Music playback controls are available inside Music → All Songs.

## Concepts Implemented

- React class components
- State and props
- Functional setState
- Conditional rendering
- Component composition
- Parent-child communication
- Lifting state up
- React refs
- Event handling
- JavaScript array methods
- Pointer capture
- Angle calculation using Math.atan2()
- Audio event handling
- CSS Modules

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository.

```bash
git clone https://github.com/P-Sharath-Dev/ipod-using-REACT-Project.git
```

2. Navigate to the project directory.

```bash
cd ipod-using-REACT-Project
```

3. Install the dependencies.

```bash
npm install
```

4. Start the development server.

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Objective

This project was developed as part of the Coding Ninjas React course to strengthen my understanding of React class components, component communication, state management, event handling and JavaScript.

The project was rebuilt independently to gain a deeper understanding of the implementation rather than relying on existing solutions.
