import "./App.css";
import Header from "./components/main/Header";
import { Outlet } from "react-router";

function App() {
  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
}

export default App;
