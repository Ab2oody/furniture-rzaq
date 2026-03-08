import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { authAPI } from "../api";

export default function AdminSettings() {
  const { storeInfo, updateStoreInfo } = useStore();
  const [form, setForm] = useState(storeInfo);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState({ text: "", type: "" });

  const handleSave = async () => {
    setSaving(true); setError("");
    try {
      await updateStoreInfo(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) {
      setPwMsg({ text: "كلمة المرور الجديدة غير متطابقة", type: "error" });
      return;
    }
    try {
      await authAPI.changePassword(pwForm.currentPassword, pwForm.newPassword);
      setPwMsg({ text: "✓ تم تغيير كلمة المرور بنجاح", type: "success" });
      setPwForm({ currentPassword: "", newPassword: "", confirm: "" });
    } catch (err) {
      setPwMsg({ text: err.message, type: "error" });
    }
  };

  const fields = [
    { key: "name", label: "اسم المعرض" },
    { key: "tagline", label: "الشعار" },
    { key: "description", label: "وصف المعرض", textarea: true },
    { key: "phone", label: "هاتف 1" },
    { key: "phone2", label: "هاتف 2" },
    { key: "email", label: "البريد الإلكتروني" },
    { key: "address", label: "العنوان" },
    { key: "workHours", label: "ساعات العمل" },
    { key: "whatsapp", label: "رقم واتساب" },
    { key: "facebook", label: "رابط فيسبوك" },
    { key: "instagram", label: "رابط انستغرام" },
    { key: "established", label: "سنة التأسيس" },
  ];

  return (
    <div className="admin-settings">
      {/* معلومات المعرض */}
      <div className="admin-section-header">
        <h2>معلومات المعرض</h2>
        <button className="btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? "جاري الحفظ..." : saved ? "✓ تم الحفظ!" : "حفظ التغييرات"}
        </button>
      </div>
      {error && <div className="login-error">⚠️ {error}</div>}
      <div className="settings-grid">
        {fields.map(f => (
          <div key={f.key} className={`form-group ${f.textarea ? "form-full" : ""}`}>
            <label>{f.label}</label>
            {f.textarea ? (
              <textarea rows={3} value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            ) : (
              <input value={form[f.key] || ""} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            )}
          </div>
        ))}
      </div>

      {/* تغيير كلمة المرور */}
      <div style={{ marginTop: 48 }}>
        <div className="admin-section-header">
          <h2>تغيير كلمة المرور</h2>
        </div>
        {pwMsg.text && (
          <div className={pwMsg.type === "success" ? "success-msg" : "login-error"} style={{ marginBottom: 16 }}>
            {pwMsg.text}
          </div>
        )}
        <form onSubmit={handleChangePassword} className="settings-grid">
          <div className="form-group">
            <label>كلمة المرور الحالية</label>
            <input type="password" value={pwForm.currentPassword}
              onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>كلمة المرور الجديدة</label>
            <input type="password" value={pwForm.newPassword}
              onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })} required minLength={8} />
          </div>
          <div className="form-group">
            <label>تأكيد كلمة المرور الجديدة</label>
            <input type="password" value={pwForm.confirm}
              onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })} required />
          </div>
          <div className="form-group" style={{ alignSelf: "end" }}>
            <button type="submit" className="btn-primary">تغيير كلمة المرور</button>
          </div>
        </form>
      </div>
    </div>
  );
}
