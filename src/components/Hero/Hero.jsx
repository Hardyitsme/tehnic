import logo from "../../assets/logo.avif";
import telegramLogo from "../../assets/telegram.png";
import maxLogo from "../../assets/max.svg";
import phone from "../../assets/phone.png";
import "./Hero.css";

export default function Hero() {
  return (
    <div className="root_hero">
      <div className="logo_hero">
        <img src={logo} alt="mainLogo" height="80" width="180" />
      </div>

      <div className="main_text_hero">
        <span>Ремонт Телефонов и Ноутбуков</span>
      </div>

      <a href="tel:+79377790600" className="phone_number">
        +7 (937) 77-90-600
      </a>

      <div className="social_buttons">
        <a
          href="tel:+79377790600"
          target="_blank"
          rel="noopener noreferrer"
          className="social_btn phone_btn"
          aria-label="Phone"
        >
          <img src={phone} alt="phone_btn" />
        </a>
        <a
          href="https://max.ru/u/f9LHodD0cOKnkx3lETu3IfAcrFF2EugIDH2Bf5yCYlu9_jArL2EA82QCGJU"
          target="_blank"
          rel="noopener noreferrer"
          className="social_btn max_btn"
          aria-label="Max"
        >
          <img src={maxLogo} alt="Max" />
        </a>
        <a
          href="https://t.me/tehnic_repair"
          target="_blank"
          rel="noopener noreferrer"
          className="social_btn telegram_btn"
          aria-label="Telegram"
        >
          <img src={telegramLogo} alt="Telegram" />
        </a>
      </div>
    </div>
  );
}
