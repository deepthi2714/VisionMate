import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import About from "./pages/About";

import ObjectDetection from "./features/ObjectDetection";
import TextToSpeech from "./features/TextToSpeech";
import SpeechToText from "./features/SpeechToText";
import Todo from "./features/Todo";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* PROJECT ROUTES */}
        <Route path="/object-detection" element={<ObjectDetection />} />
        <Route path="/text-to-speech" element={<TextToSpeech />} />
        <Route path="/speech-to-text" element={<SpeechToText />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
