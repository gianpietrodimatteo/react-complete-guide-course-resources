import { useState } from "react";
import Header from "./components/Header";
import InputGroup from "./components/InputGroup";
import ResultTable from "./components/ResultTable";

function App() {
  const [initialInvestment, setInitialInvestment] = useState(10000);
  const [anualInvestment, setAnualInvestment] = useState(300);
  const [expetedReturn, setExpectedReturn] = useState(5.5);
  const [duration, setDuration] = useState(12);

  return (
    <>
      <Header />
      <div id="user-input">
        <InputGroup
          label="Initial Investment"
          onChange={setInitialInvestment}
          value={initialInvestment}
        />
        <InputGroup
          label="Annual Investment"
          onChange={setAnualInvestment}
          value={anualInvestment}
        />
        <InputGroup
          label="Expected Return"
          onChange={setExpectedReturn}
          value={expetedReturn}
        />
        <InputGroup label="Duration" onChange={setDuration} value={duration} />
      </div>
      <ResultTable
        initialInvestment={initialInvestment}
        anualInvestment={anualInvestment}
        expectedReturn={expetedReturn}
        duration={duration}
      />
    </>
  );
}

export default App;
