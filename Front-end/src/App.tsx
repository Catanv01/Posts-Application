import './App.css'
import { BrowserRouter, Route, Routes} from "react-router-dom";

import CreatePost from './pages/CreatePost'
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/CreatePost" element={<CreatePost />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
