export default function CoreConcept({ image, title, description }) {
  return (
    <li>
      <img src={image} alt={title}></img>
      <h3>{title}</h3>
      <h2>{description}</h2>
    </li>
  );
}
