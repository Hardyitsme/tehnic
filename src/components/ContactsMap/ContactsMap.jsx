import "./ContactsMap.css";

export default function ContactsMap() {
  return (
    <div className="root_contacts">
      <div className="container">
        <h2 className="title">Как нас найти</h2>
        <div className="contacts_grid">
          <div className="contacts_info">
            <h3>Контакты</h3>
            <p>
              <strong>Адрес:</strong>
              <br />
              г. Казань, ул. Копылова, 1Б
            </p>
            <p className="phone">
              <strong>Телефон:</strong>
              <a href="tel:+79377790600">+7 (937) 779-0-600</a>
            </p>
            <p>
              <strong>Telegram:</strong>
              <br />
              <a
                href="https://t.me/tehnic"
                target="_blank"
                rel="noopener noreferrer"
              >
                @tehnic
              </a>
            </p>
            <p>
              <strong>Max:</strong>
              <br />
              <a
                href="https://max.ru/u/f9LHodD0cOKnkx3lETu3IfAcrFF2EugIDH2Bf5yCYlu9_jArL2EA82QCGJU"
                target="_blank"
                rel="noopener noreferrer"
              >
                @tehnic
              </a>
            </p>
            <p>
              <strong>Режим работы:</strong>
              <br />
              Пн–Вс: 10:00 - 21:00
            </p>
          </div>

          <div className="contacts_map">
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                height: "100%",
                minHeight: "400px",
              }}
            >
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=49.106414%2C55.798497&oid=215678494056&ol=biz&z=14"
                width="100%"
                height="100%"
                allowFullScreen
                title="Карта проезда"
                style={{
                  position: "relative",
                  border: "none",
                  borderRadius: "1rem",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
