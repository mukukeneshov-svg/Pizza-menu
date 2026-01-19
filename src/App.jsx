import "./App.css";
import { Header } from "./components/Header";
import { Main } from "./components/Main";
import { PizzaList } from "./components/PizzaList";

function App() {
  return (
    <>
      <Header />
      <Main/>
      <PizzaList/>
    </>
  );
}

export default App;
