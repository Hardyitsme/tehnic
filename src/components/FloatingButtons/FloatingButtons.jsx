import { useState, useEffect, useRef } from "react";
import "./FloatingButtons.css";
import phone from "../../assets/phone.png";
import telegramLogo from "../../assets/telegram.png";
import maxLogo from "../../assets/max.svg";

export default function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);
  const hasBeenVisible = useRef(false);

  useEffect(() => {
    const triggerElement = document.querySelector(".root_hero");
    if (!triggerElement) {
      const handleScroll = () => {
        if (window.scrollY > 300 && !hasBeenVisible.current) {
          setIsVisible(true);
          hasBeenVisible.current = true;
        }
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.bottom < 0) {
            if (!hasBeenVisible.current) {
              setIsVisible(true);
              hasBeenVisible.current = true;
              observer.disconnect();
            }
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -100% 0px" },
    );
    observer.observe(triggerElement);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`floating-buttons ${isVisible ? "visible" : "hidden"}`}>
      <a
        href="tel:+79377790600"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn phone-floating"
        aria-label="Позвонить"
      >
        <img src={phone} alt="Phone" />
        <span>Позвонить</span>
      </a>
      <a
        href="https://t.me/tehnic_repair"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn telegram-floating"
        aria-label="Telegram"
      >
        <img src={telegramLogo} alt="Telegram" />
        <span>Telegram</span>
      </a>
      <a
        href="https://max.ru/u/f9LHodD0cOKnkx3lETu3IfAcrFF2EugIDH2Bf5yCYlu9_jArL2EA82QCGJU"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn max-floating"
        aria-label="Max"
      >
        <img src={maxLogo} alt="Max" />
        <span>Max</span>
      </a>
    </div>
  );
}
