import Image from "next/image";

export default function Nav() {
  return (
    <nav className="business-nav business-wrap" aria-label="ניווט ראשי">
      <a href="#top" aria-label="דיפלוי, לראש הדף"><Image priority src="/assets/brand/deploy-logo.svg" width={135} height={40} alt="deploy" /></a>
      <div><a href="#examples">דוגמאות</a><a href="#clients">לקוחות</a><a href="#contact">לתיאום שיחת מיפוי</a></div>
    </nav>
  );
}
