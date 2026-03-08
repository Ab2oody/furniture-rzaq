import { useState } from "react";
import { useStore } from "../context/StoreContext";

export default function ContactPage() {
  const { storeInfo } = useStore();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `السلام عليكم\nاسمي: ${form.name}\nرقمي: ${form.phone}\nالرسالة: ${form.message}`;
    window.open(`https://wa.me/964${storeInfo.whatsapp}?text=${encodeURIComponent(msg)}`);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="contact-page">
      <div className="page-hero">
        <h1>تواصل معنا</h1>
        <p>نحن هنا لمساعدتك</p>
      </div>

      <div className="contact-layout">
        {/* Info */}
        <div className="contact-info">
          <h2>معلومات التواصل</h2>

          {[
            { icon: "📍", label: "العنوان", value: storeInfo.address },
            { icon: "📞", label: "هاتف 1", value: storeInfo.phone, link: `tel:${storeInfo.phone}` },
            { icon: "📞", label: "هاتف 2", value: storeInfo.phone2, link: `tel:${storeInfo.phone2}` },
            { icon: "📧", label: "البريد الإلكتروني", value: storeInfo.email, link: `mailto:${storeInfo.email}` },
            { icon: "🕐", label: "ساعات العمل", value: storeInfo.workHours },
          ].map((item, i) => (
            <div key={i} className="contact-item">
              <span className="contact-icon">{item.icon}</span>
              <div>
                <span className="contact-label">{item.label}</span>
                {item.link ? (
                  <a href={item.link} className="contact-value">{item.value}</a>
                ) : (
                  <span className="contact-value">{item.value}</span>
                )}
              </div>
            </div>
          ))}

          <a
            href={`https://wa.me/964${storeInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp btn-large"
          >
            💬 تحدث معنا على واتساب
          </a>
        </div>

        {/* Form */}
        <div className="contact-form-wrap">
          <h2>أرسل لنا رسالة</h2>
          <p>سيتم تحويل رسالتك عبر واتساب</p>

          {sent && <div className="success-msg">✓ تم الإرسال بنجاح!</div>}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>الاسم الكريم</label>
              <input
                type="text"
                placeholder="أدخل اسمك"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>رقم الهاتف</label>
              <input
                type="tel"
                placeholder="07XXXXXXXX"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>الرسالة</label>
              <textarea
                placeholder="اكتب استفسارك هنا..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                rows={5}
                required
              />
            </div>
            <button type="submit" className="btn-primary btn-full">
              إرسال الرسالة
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
