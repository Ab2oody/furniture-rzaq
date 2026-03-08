import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { getImageUrl } from "../api";

const emptyForm = {
  name: "", category_id: "", price: "", description: "",
  featured: false, in_stock: true,
};

export default function AdminProducts() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [imageUrls, setImageUrls] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [deleteImgIds, setDeleteImgIds] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const openNew = () => {
    setForm(emptyForm);
    setImageUrls("");
    setImageFiles([]);
    setDeleteImgIds([]);
    setEditing(null);
    setError("");
    setShowForm(true);
  };

  const openEdit = (product) => {
    setForm({
      name: product.name,
      category_id: product.category_id || "",
      price: product.price,
      description: product.description || "",
      featured: product.featured,
      in_stock: product.in_stock,
    });
    setImageUrls("");
    setImageFiles([]);
    setDeleteImgIds([]);
    setEditing(product);
    setError("");
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.price) { setError("الاسم والسعر مطلوبان"); return; }
    setSaving(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("price", form.price);
      fd.append("category_id", form.category_id);
      fd.append("featured", form.featured);
      fd.append("in_stock", form.in_stock);
      imageFiles.forEach(f => fd.append("images", f));
      if (imageUrls.trim()) fd.append("image_urls", imageUrls.trim());
      if (deleteImgIds.length > 0) fd.append("delete_images", JSON.stringify(deleteImgIds));

      if (editing) {
        await updateProduct(editing.id, fd);
      } else {
        await addProduct(fd);
      }
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try { await deleteProduct(id); } catch (err) { alert(err.message); }
    setDeleteConfirm(null);
  };

  const formatPrice = (price) => new Intl.NumberFormat("ar-IQ").format(price) + " د.ع";

  return (
    <div className="admin-products">
      <div className="admin-section-header">
        <h2>إدارة المنتجات ({products.length})</h2>
        <button className="btn-primary" onClick={openNew}>+ إضافة منتج</button>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>الصورة</th><th>الاسم</th><th>التصنيف</th><th>السعر</th><th>الحالة</th><th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => {
              const primaryImg = p.images?.find(i => i.is_primary) || p.images?.[0];
              const cat = categories.find(c => c.id === p.category_id);
              return (
                <tr key={p.id}>
                  <td>
                    {primaryImg ? (
                      <img src={getImageUrl(primaryImg.url)} alt={p.name} className="table-img" />
                    ) : (
                      <div className="table-img-placeholder">لا صورة</div>
                    )}
                  </td>
                  <td>
                    <div className="table-name">{p.name}</div>
                    {p.featured && <span className="badge-featured">مميز</span>}
                  </td>
                  <td>{cat?.name || "-"}</td>
                  <td>{formatPrice(p.price)}</td>
                  <td>
                    <span className={`badge-stock ${p.in_stock ? "in" : "out"}`}>
                      {p.in_stock ? "متوفر" : "نفذ"}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-edit" onClick={() => openEdit(p)}>تعديل</button>
                      <button className="btn-delete" onClick={() => setDeleteConfirm(p.id)}>حذف</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>تأكيد الحذف</h3>
            <p>هل أنت متأكد من حذف هذا المنتج؟ لا يمكن التراجع.</p>
            <div className="modal-actions">
              <button className="btn-delete" onClick={() => handleDelete(deleteConfirm)}>نعم، احذف</button>
              <button className="btn-secondary" onClick={() => setDeleteConfirm(null)}>إلغاء</button>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal modal-large">
            <div className="modal-header">
              <h3>{editing ? "تعديل المنتج" : "إضافة منتج جديد"}</h3>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>

            {error && <div className="login-error">⚠️ {error}</div>}

            <div className="form-grid">
              <div className="form-group">
                <label>اسم المنتج *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>التصنيف</label>
                <select value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })}>
                  <option value="">-- بدون تصنيف --</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>السعر (دينار عراقي) *</label>
                <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
              </div>
              <div className="form-group form-full">
                <label>الوصف</label>
                <textarea rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>

              {/* صور الموجودة عند التعديل */}
              {editing && editing.images?.length > 0 && (
                <div className="form-group form-full">
                  <label>الصور الحالية (اضغط × لحذف)</label>
                  <div className="image-previews">
                    {editing.images.filter(img => !deleteImgIds.includes(img.id)).map(img => (
                      <div key={img.id} className="preview-wrap">
                        <img src={getImageUrl(img.url)} alt="" className="preview-img" />
                        <button
                          className="preview-delete"
                          onClick={() => setDeleteImgIds(prev => [...prev, img.id])}
                        >×</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="form-group form-full">
                <label>إضافة صور جديدة</label>
                <div className="image-upload-area">
                  <input
                    type="file" multiple accept="image/*" className="file-input" id="img-upload"
                    onChange={e => setImageFiles(Array.from(e.target.files))}
                  />
                  <label htmlFor="img-upload" className="file-label">
                    📁 اختر صور من جهازك (JPG, PNG, WEBP)
                  </label>
                </div>
                {imageFiles.length > 0 && (
                  <div className="image-previews">
                    {imageFiles.map((f, i) => (
                      <img key={i} src={URL.createObjectURL(f)} alt="" className="preview-img" />
                    ))}
                  </div>
                )}
                <textarea
                  rows={2}
                  placeholder="أو أدخل روابط URL (رابط في كل سطر)"
                  value={imageUrls}
                  onChange={e => setImageUrls(e.target.value)}
                  style={{ marginTop: 10 }}
                />
              </div>

              <div className="form-group form-checks">
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} />
                  منتج مميز
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.in_stock} onChange={e => setForm({ ...form, in_stock: e.target.checked })} />
                  متوفر في المخزون
                </label>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? "جاري الحفظ..." : (editing ? "حفظ التغييرات" : "إضافة المنتج")}
              </button>
              <button className="btn-secondary" onClick={() => setShowForm(false)} disabled={saving}>إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
