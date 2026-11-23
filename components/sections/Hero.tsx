import Nav from "@/components/Nav";
import Image from "next/image";

export default function Hero() {
  return (
    <header className="business-hero" id="top">
      <Nav />
      <div className="business-wrap hero-layout">
        <div className="hero-copy">
          <h1>כמה מהיום של הצוות שלכם הולך על <em>עבודה ידנית?</em></h1>
          <p>להעתיק הזמנה מהקופה לאקסל. לבדוק מי חזר לליד. לברר איזו חשבונית שולמה. נחבר בין הכלים של העסק כדי שהצוות יקדיש פחות זמן להקלדות ולבירורים.</p>
          <a className="business-cta" href="#contact">לתיאום שיחת מיפוי <span aria-hidden="true">←</span></a>
          <p className="hero-offer">נמפה יחד תהליך אחד ונבחר מאיפה להתחיל.</p>
        </div>
        <figure className="hero-product">
          <div className="product-art">
            <Image priority src="/assets/success/webiz-business.webp" width={960} height={541} sizes="(max-width: 740px) 94vw, 43vw" alt="מערכת ההזמנות של Webiz שבנינו, במסך ניהול ובטלפון" />
          </div>
          <figcaption><span dir="ltr">webiz</span><span>מההזמנה ועד פתיחת דלת המשרד</span></figcaption>
        </figure>
      </div>
    </header>
  );
}
