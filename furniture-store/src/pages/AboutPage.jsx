import { useStore } from "../context/StoreContext";

export default function AboutPage({ navigate }) {
  const { storeInfo } = useStore();

  return (
    <div className="about-page">
      <div className="page-hero">
        <h1>من نحن</h1>
        <p>قصتنا وقيمنا</p>
      </div>

      <div className="about-content">
        <div className="about-intro">
          <div className="about-text">
            <span className="section-badge">قصتنا</span>
            <h2>معرض {storeInfo.name}</h2>
            <p>{storeInfo.description}</p>
            <p>
              منذ تأسيسنا عام {storeInfo.established}، ونحن نسعى جاهدين لتقديم أجود أنواع الأثاث
              الذي يجمع بين الجمال والمتانة. نفخر بثقة آلاف العملاء الكرام في مختلف أنحاء العراق.
            </p>
            <button className="btn-primary" onClick={() => navigate("contact")}>
              تواصل معنا
            </button>
          </div>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"
              alt="المعرض"
            />
          </div>
        </div>

        {/* Values */}
        <div className="values-section">
          <div className="section-header">
            <span className="section-badge">قيمنا</span>
            <h2>ما نؤمن به</h2>
            <div className="section-line"></div>
          </div>
          <div className="values-grid">
            {[
              { icon: "🌟", title: "التميز", desc: "نسعى دائماً للتميز في كل ما نقدمه من منتجات وخدمات" },
              { icon: "🤝", title: "الأمانة", desc: "نلتزم بالشفافية والصدق مع عملائنا في كل تعاملاتنا" },
              { icon: "💡", title: "الابتكار", desc: "نواكب أحدث التصاميم والابتكارات في عالم الأثاث" },
              { icon: "❤️", title: "رضا العميل", desc: "رضاكم هو هدفنا الأول ومقياس نجاحنا الحقيقي" },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <span>{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="timeline-section">
          <div className="section-header">
            <span className="section-badge">مسيرتنا</span>
            <h2>رحلتنا عبر السنين</h2>
            <div className="section-line"></div>
          </div>
          <div className="timeline">
            {[
              { year: storeInfo.established, title: "التأسيس", desc: "انطلقت رحلتنا بمعرض صغير وحلم كبير" },
              { year: "2010", title: "التوسع", desc: "افتتحنا معرضنا الكبير وزدنا تشكيلتنا" },
              { year: "2015", title: "الانتشار", desc: "أصبحنا من أكبر معارض الأثاث في المنطقة" },
              { year: new Date().getFullYear().toString(), title: "اليوم", desc: "نستمر في تقديم الأفضل لعملائنا الكرام" },
            ].map((t, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-year">{t.year}</div>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>{t.title}</h4>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
