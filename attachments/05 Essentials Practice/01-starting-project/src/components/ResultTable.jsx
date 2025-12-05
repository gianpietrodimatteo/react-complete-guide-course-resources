import { formatter } from "../util/investment";

function calculateYear(
  previousInvestment,
  investedCapital,
  expectedReturn,
  previousInterest
) {
  const interest = previousInvestment * expectedReturn * 0.01;
  const totalInterest = interest + previousInterest;
  return {
    interest: interest,
    totalInterest: totalInterest,
    investedCapital: investedCapital,
    investmentValue: investedCapital + totalInterest,
  };
}

export default function ResultTable({
  initialInvestment,
  anualInvestment,
  expectedReturn,
  duration,
}) {
  const table = [];

  table.push(
    calculateYear(
      initialInvestment,
      initialInvestment + anualInvestment,
      expectedReturn,
      0
    )
  );

  for (let i = 1; i < duration; i++) {
    table.push(
      calculateYear(
        table[i - 1].investmentValue,
        initialInvestment + anualInvestment * (i + 1),
        expectedReturn,
        table[i - 1].interest
      )
    );
  }

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {table.map((row, rowIndex) => (
          <tr>
            <td>{rowIndex + 1}</td>
            <td>{formatter.format(row.investmentValue)}</td>
            <td>{formatter.format(row.interest)}</td>
            <td>{formatter.format(row.totalInterest)}</td>
            <td>{formatter.format(row.investedCapital)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
