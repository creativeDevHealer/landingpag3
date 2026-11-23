const clients = [
  ["second-row/3", "Samsung"],
  ["second-row/1", "סופר־פארם"],
  ["third-row/3", "לנדסמן"],
  ["second-row/5", "Schwarzkopf Professional"],
  ["first-row/4", "Webiz"],
  ["second-row/2", "The Jerusalem Post"],
];

export default function LogosSection() {
  return (
    <section className="business-logos" aria-label="לקוחות דיפלוי">
      <div className="business-wrap">
        <p>בין הלקוחות שלנו</p>
        <ul>{clients.map(([asset, name]) => <li key={asset}><img width="164" height="71" src={`/assets/logos/${asset}.svg`} alt={name} /></li>)}</ul>
      </div>
    </section>
  );
}
