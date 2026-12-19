import Login from "./pages/Login/Login";
import TeyaDashboard from "./TeyaDashboard";
import "./teya-ui.css";

function App() {
  return localStorage.getItem("token") ? <TeyaDashboard /> : <Login />;
}

export default App;
