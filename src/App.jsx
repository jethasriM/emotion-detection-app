import Header from "./components/Header";
import ProjectCard from "./components/ProjectCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />

      <ProjectCard
        title="🌍 Earthquake Prediction (CNN + LSTM)"
        description="A hybrid deep learning system using CNN for feature extraction and LSTM for temporal dependency modeling on seismic time-series data."
        points={[
          "Time-series preprocessing & noise reduction",
          "CNN + LSTM hybrid architecture",
          "Evaluation using RMSE & accuracy metrics"
        ]}
      />

      <ProjectCard
        title="Facial Emotion Detection Web App"
        description="A real-time emotion detection system using webcam input and face-api.js integrated into a React-based frontend."
        points={[
          "Real-time webcam inference",
          "Client-side ML using TensorFlow.js",
          "Live UI feedback with emotion labels"
        ]}
      />

      <Footer />
    </div>
  );
}

export default App;
