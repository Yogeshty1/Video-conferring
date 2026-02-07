# Video Conferencing Platform

A real-time video conferencing application built with React and WebRTC technologies.

## Features

- 🎥 **Camera Preview**: Live camera feed display
- 📹 **Video Streaming**: Real-time video communication
- 🌐 **WebRTC Integration**: Peer-to-peer video communication
- 💬 **Socket.io Connection**: Real-time signaling and messaging
- 🎨 **Modern UI**: Clean and responsive interface

## Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Fast build tool and dev server
- **Socket.io Client** - Real-time communication
- **WebRTC** - Peer-to-peer video/audio streaming
- **CSS3** - Styling and animations

### Backend
- Node.js with Socket.io for signaling server
- WebRTC for peer connections

## Project Structure

```
video-confercing/
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main application component
│   │   ├── Video.jsx        # Video streaming component
│   │   ├── CameraPreview.jsx # Camera preview component
│   │   ├── CameraTest.jsx   # Camera testing utilities
│   │   ├── App.css          # Main styles
│   │   ├── CameraPreview.css # Camera preview styles
│   │   └── video.css        # Video component styles
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
├── backend/                 # Backend server files
└── README.md               # This file
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Yogeshty1/Video-conferring.git
cd Video-conferring
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Install backend dependencies:
```bash
cd ../backend
npm install
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm run dev
```

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Camera Access**: Allow camera permissions when prompted
2. **Preview**: Your camera feed will appear in the preview section
3. **Video Call**: Use the video component to start/join video calls
4. **Real-time Communication**: Connect with other users through WebRTC

## Development Scripts

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend
```bash
npm run dev      # Start development server
npm start        # Start production server
```

## Browser Support

This application requires modern browsers that support:
- WebRTC API
- MediaDevices API
- ES6+ JavaScript

Supported browsers:
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Current Status

✅ Camera preview implementation  
✅ Basic video streaming setup  
✅ Socket.io integration  
🚧 Real-time peer connections (in progress)  
🚧 Multi-user video rooms (planned)  
🚧 Audio communication (planned)  
🚧 Screen sharing (planned)  

## Issues and Future Enhancements

- [ ] Add audio streaming support
- [ ] Implement room-based video calls
- [ ] Add screen sharing functionality
- [ ] Improve UI/UX with better controls
- [ ] Add chat functionality
- [ ] Implement recording features
- [ ] Add mobile responsiveness
- [ ] Performance optimization for multiple participants

## Contact

Created by [@Yogeshty1](https://github.com/Yogeshty1)

---

**Note**: This is a work-in-progress project. Features are being actively developed and improved.
