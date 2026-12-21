import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import ReadingPage from "./pages/ReadingPage";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/reading" element={<ReadingPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
