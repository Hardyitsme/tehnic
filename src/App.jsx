import Hero from "./components/Hero/Hero";
import WhyChooseUs from "./components/WhyChoiseUs/WhyChoiseUs";
import Services from "./components/Services/Services";
import YandexReviews from "./components/YandexReviews/YandexReviews";
import Main from "./components/Main/Main";
import Separator from "./components/Separator/Separator";
import ContactsMap from "./components/ContactsMap/ContactsMap";
import FloatingButtons from "./components/FloatingButtons/FloatingButtons";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div>
      <Hero />
      <Separator />
      <Main />
      <Separator />
      <Services />
      <Separator />
      <WhyChooseUs />
      <Separator />
      <YandexReviews />
      <ContactsMap />
      <FloatingButtons />
      <Footer />
    </div>
  );
}

export default App;
