import "./App.css";
// import First from './First';
// import Pr from './products.json';
import Products from "./products";


function App() {
  return (
    <div className="container-fluid p-5">
      <h1 className="text-center text-primary">Product Store</h1>
      <Products />
    </div>
  );
}

export default App;
