import { useState } from "react";
import { useStore } from "../context/StoreContext";

export default function AdminCategories() {
  const { categories, addCategory, updateCategory, deleteCategory } = useStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", icon: "🛋️" });
  const [showForm, setShowForm] = useState(false);

  const icons = ["🛏️", "🛋️", "🍽️", "💼", "🧸", "🍳", "🪑", "🛁", "🪞", "🖼️"];

  const openNew = () => {
    setForm({ name: "", icon: "🛋️" });
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (cat) => {
    setForm({ name: cat.name, icon: cat.icon });
    setEditing(cat.id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editing) updateCategory(editing, form);
    else addCategory(form);
    setShowForm(false);
  };

  return (
    <div className="admin-categories">
      <div className="admin-section-header">
        <h2>إدارة التصنيفات ({categories.length})</h2>
        <button className="btn-primary" onClick={openNew}>+ إضافة تصنيف</button>
      </div>

      <div className="cat-admin-grid">
        {categories.map(cat => (
          <div key={cat.id} className="cat-admin-card">
            <span className="cat-admin-icon">{cat.icon}</span>
            <h3>{cat.name}</h3>
            <span>{cat.count} قطعة</span>
            <div className="cat-admin-actions">
              <button className="btn-edit" onClick={() => openEdit(cat)}>تعديل</button>
              <button className="btn-delete" onClick={() => deleteCategory(cat.id)}>حذف</button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editing ? "تعديل التصنيف" : "إضافة تصنيف جديد"}</h3>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <div className="form-group">
              <label>اسم التصنيف</label>
              <input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="مثال: غرف النوم"
              />
            </div>
            <div className="form-group">
              <label>الأيقونة</label>
              <div className="icon-picker">
                {icons.map(icon => (
                  <button
                    key={icon}
                    className={`icon-btn ${form.icon === icon ? "active" : ""}`}
                    onClick={() => setForm({ ...form, icon })}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-primary" onClick={handleSave}>حفظ</button>
              <button className="btn-secondary" onClick={() => setShowForm(false)}>إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
