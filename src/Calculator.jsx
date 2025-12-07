import { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("");
  const [angka1, setAngka1] = useState(null);
  const [operator, setOperator] = useState(null);

  const handleNumber = (value) => {
    setDisplay((prev) => prev + value);
  };

  const handleOperator = (op) => {
    if (display === "") return;
    setAngka1(parseFloat(display));
    setOperator(op);
    setDisplay("");
  };

  const hitung = () => {
    if (angka1 === null || display === "") return;

    const angka2 = parseFloat(display);
    let result = 0;

    switch (operator) {
      case "+":
        result = angka1 + angka2;
        break;
      case "-":
        result = angka1 - angka2;
        break;
      case "*":
        result = angka1 * angka2;
        break;
      case "/":
        if (angka2 === 0) {
          setDisplay("Error");
          return;
        }
        result = angka1 / angka2;
        break;
      default:
        return;
    }

    setDisplay(result.toString());
    setAngka1(null);
    setOperator(null);
  };

  const clearDisplay = () => {
    setDisplay("");
    setAngka1(null);
    setOperator(null);
  };

  return (
    <div className="calc-container">
      <div className="calc-display">{display || "0"}</div>

      <div className="calc-buttons">
        <button className="btn clear" onClick={clearDisplay}>C</button>
        <button className="btn" onClick={() => handleOperator("/")}>÷</button>
        <button className="btn" onClick={() => handleOperator("*")}>×</button>

        <button className="btn" onClick={() => handleNumber("7")}>7</button>
        <button className="btn" onClick={() => handleNumber("8")}>8</button>
        <button className="btn" onClick={() => handleNumber("9")}>9</button>
        <button className="btn" onClick={() => handleOperator("-")}>−</button>

        <button className="btn" onClick={() => handleNumber("4")}>4</button>
        <button className="btn" onClick={() => handleNumber("5")}>5</button>
        <button className="btn" onClick={() => handleNumber("6")}>6</button>
        <button className="btn" onClick={() => handleOperator("+")}>+</button>

        <button className="btn" onClick={() => handleNumber("1")}>1</button>
        <button className="btn" onClick={() => handleNumber("2")}>2</button>
        <button className="btn" onClick={() => handleNumber("3")}>3</button>

        <button className="btn zero" onClick={() => handleNumber("0")}>0</button>
        <button className="btn" onClick={() => handleNumber(".")}>.</button>
        <button className="btn equal" onClick={hitung}>=</button>
      </div>
    </div>
  );
}

export default Calculator;
