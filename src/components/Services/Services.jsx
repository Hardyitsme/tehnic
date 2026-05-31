import "./Services.css";
import phone from "../../assets/phoneRepair.avif";
import laptop from "../../assets/laptopRepair.avif";
import tablet from "../../assets/tabletRepair.avif";

const services = [
  {
    title: "Ремонт Смартфонов",
    img: phone,
    desc: "Полный спектр: дисплеи, батареи, разъёмы, кнопки, восстановление после воды. Любые бренды. Работаем аккуратно — никаких следов вскрытия.",
  },
  {
    title: "Ремонт Ноутбуков",
    img: laptop,
    desc: "Замена клавиатур, чистка от пыли, замена термопасты. Приведём устройство в порядок без лишних сложностей.",
  },
  {
    title: "Ремонт Планшетов",
    img: tablet,
    desc: "Замена экранов, разъёмов зарядки, аккумуляторов. Ремонт кнопок, восстановление после воды. Работаем со всеми брендами - быстро и аккуратно.",
  },
];

export default function Services() {
  return (
    <div className="root_services">
      <div className="container">
        <h2 className="title">Наши услуги</h2>
        <div className="grid">
          {services.map((service, idx) => (
            <div key={idx} className="card">
              <h3>{service.title}</h3>
              <img src={service.img} alt={service.title} className="card_img" />
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
