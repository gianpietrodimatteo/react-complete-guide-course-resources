import logoImg from "../assets/investment-calculator-logo.png";

export default function Header() {
  return (
    <div id="header">
      <img src={logoImg} alt="Investment calculator logo"></img>
      <h1>Investment Calculator</h1>
    </div>
  );
}
