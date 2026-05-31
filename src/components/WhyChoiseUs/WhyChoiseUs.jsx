import "./WhyChoiseUs.css";

const reasons = [
  {
    title: "Честная цена",
    desc: "Называем стоимость до начала работ — без скрытых платежей и сюрпризов.",
  },
  {
    title: "Оригинальные запчасти",
    desc: "Используем только качественные комплектующие. Даём прозрачную гарантию.",
  },
  {
    title: "Опытные мастера с многолетним стажем",
    desc: "Вернём вашему устройству вид как после покупки. Работаем аккуратно, никаких следов вскрытия и кривых рук.",
  },
];

export default function WhyChooseUs() {
  return (
    <div className="root_why">
      <div className="container">
        <h2 className="title">Почему выбирают нас</h2>
        <div className="grid">
          {reasons.map((reason, idx) => (
            <div key={idx} className="card">
              <h3>{reason.title}</h3>
              <p>{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
