import "./YandexReviews.css";

export default function YandexReviews() {
  return (
    <div className="root_yandex_reviews">
      <div className="container">
        <h2 className="title">Отзывы наших клиентов</h2>{" "}
        <p className="subtitle">
          Более 4000 довольных клиентов. Реальные отзывы на Яндекс Картах
        </p>
        <iframe
          src="https://yandex.ru/sprav/widget/rating-badge/215678494056?type=award"
          width="150"
          height="50"
          frameborder="0"
        ></iframe>
        <div className="reviews_widget">
          <iframe
            src="https://yandex.ru/maps-reviews-widget/215678494056?comments"
            title="Отзывы на Яндекс Картах"
            frameBorder="0"
            allowFullScreen
            className="reviews_iframe"
          />
        </div>
        <div className="cta">
          <a
            href="https://yandex.ru/maps/-/CPV044PV"
            target="_blank"
            rel="noopener noreferrer"
            className="cta_button"
          >
            Все отзывы на Яндекс Картах →
          </a>
        </div>
      </div>
    </div>
  );
}
