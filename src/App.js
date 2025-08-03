import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FriendshipGreeting from "./components/FriendshipGreeting";
import GreetingForm from "./components/GreetingForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GreetingForm />} />
        <Route path="/greet" element={<FriendshipGreeting />} />
      </Routes>
    </Router>
  );
}

export default App;
