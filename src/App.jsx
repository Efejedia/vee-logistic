import Navbar from "./component/header";
import LandingPage from "./component/LandingPage";


function App() {
  return (
    // min-h-screen ensures the black background covers the whole page
    // overflow-x-hidden prevents weird side-scrolling from animations
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Navbar />
      <main>
        <LandingPage />
      </main>
    </div>
  );
}

export default App;
