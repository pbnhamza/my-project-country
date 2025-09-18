import { Suspense } from "react";
import "./App.css";
import Countries from "./Components/Countries/Countries";

const countriesPromise = fetch("https://openapi.programming-hero.com/api/all")
  .then((res) => res.json())
  .catch((err) => console.log(err));

function App() {
  return (
    <>
      <h1>Different Country </h1>
      <Suspense fallback={<h1>Loading data ....</h1>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
