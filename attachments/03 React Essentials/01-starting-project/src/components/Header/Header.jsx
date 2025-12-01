import reactImg from "../../assets/react-core-concepts.png";
import componentsImg from "../../assets/components.png";
import "./Header.css"; // this does not restrict the styles just to this component, you import this component and it just applies

function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

export default function Header() {
  const options = ["Fundamental", "Core", "Crucial", "Modafoca"];

  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {options[getRandomInt(options.length - 1)]} React concepts you will need
        for almost any app you are going to build!
      </p>
      <p>blabalblalba</p>
    </header>
  );
}
