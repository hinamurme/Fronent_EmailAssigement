import { useSelector } from "react-redux";
import LoginPage from "./Components/LoginPage";
import Dashboard from "./Components/Dashboard";

function App() {
  const token = useSelector((state) => state.login.token);

  return token ? <Dashboard/> : <LoginPage />;
}

export default App;