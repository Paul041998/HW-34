import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import "./index.scss";
import { store } from "./store/store";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root container missing in index.html");
}

createRoot(rootElement).render(
  <Provider store={store}>
    <App />
  </Provider>
);
