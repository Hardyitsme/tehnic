import "./Main.css";
import { Helmet } from "react-helmet-async";
import main from "../../assets/main.avif";
import telegramLogo from "../../assets/telegram.png";
import maxLogo from "../../assets/max.svg";
import phone from "../../assets/phone.png";

export default function Main() {
  <Helmet>
    <link rel="preload" as="image" href={main} />
  </Helmet>;

  return (
    <div className="root_main">
      <div className="header_main">Tehnic </div>
      <div style={{ color: "#FFB400", fontSize: "30px", margin: "5px" }}>
        Сервисный центр в Казани
      </div>
      <div className="main_text_main">
        Называем точную цену сразу — без скрытых доплат и сюрпризов. Ставим
        оригинальные комплектующие. Даём честную гарантию на работу и детали.
        Ремонт, которому можно доверять. <br />
        <span style={{ color: "#FFB400" }}>Диагностика – 0₽</span>
      </div>
      <img
        style={{ margin: "1rem" }}
        className="main_pic"
        src={main}
        alt="mainPic"
        height="500"
        width="650"
        fetchpriority="high"
        loading="eager"
      />

      <div className="check_price">
        Узнать стоимость ремонта
        <div className="social_buttons">
          <a
            href="tel:+79377790600"
            target="_blank"
            rel="noopener noreferrer"
            className="social_btn phones_btn"
            aria-label="Phone"
          >
            <img src={phone} alt="phone" /> Позвонить
          </a>
          <a
            href="https://max.ru/u/f9LHodD0cOKnkx3lETu3IfAcrFF2EugIDH2Bf5yCYlu9_jArL2EA82QCGJU"
            target="_blank"
            rel="noopener noreferrer"
            className="social_btn maxs_btn"
            aria-label="Max"
          >
            <img src={maxLogo} alt="maxLogo" height="10px" width="10px" />
            Max
          </a>
          <a
            href="https://t.me/tehnic_repair"
            target="_blank"
            rel="noopener noreferrer"
            className="social_btn telegrams_btn"
            aria-label="Telegram"
          >
            <img src={telegramLogo} alt="teleg" /> Telegram
          </a>
        </div>
      </div>
    </div>
  );
}
