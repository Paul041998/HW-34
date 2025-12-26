import { BrowserRouter } from "react-router-dom";
import Content from "./components/Content/Content";
import Header from "./components/Header/Header";
import "./App.scss";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        <Content />
      </div>
    </BrowserRouter>
  );
}

export default App;
