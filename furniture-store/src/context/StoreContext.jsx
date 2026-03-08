import { createContext, useContext, useState, useEffect } from "react";
import { productsAPI, categoriesAPI, storeAPI } from "../api";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [storeInfo, setStoreInfo] = useState({
    name: "عبد الرزاق العيساوي",
    tagline: "الأثاث الفاخر لمنزلك الجميل",
    phone: "07801234567",
    whatsapp: "07801234567",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    try {
      setLoading(true);
      const [prods, cats, info] = await Promise.all([
        productsAPI.getAll(),
        categoriesAPI.getAll(),
        storeAPI.get(),
      ]);
      setProducts(prods);
      setCategories(cats);
      setStoreInfo(info);
    } catch (err) {
      console.error("خطأ في جلب البيانات:", err);
      setError("تعذر الاتصال بالسيرفر");
    } finally {
      setLoading(false);
    }
  }

  const addProduct = async (formData) => {
    const newProd = await productsAPI.create(formData);
    setProducts(prev => [newProd, ...prev]);
    return newProd;
  };

  const updateProduct = async (id, formData) => {
    const updated = await productsAPI.update(id, formData);
    setProducts(prev => prev.map(p => p.id === id ? updated : p));
    return updated;
  };

  const deleteProduct = async (id) => {
    await productsAPI.delete(id);
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addCategory = async (data) => {
    const newCat = await categoriesAPI.create(data);
    setCategories(prev => [...prev, newCat]);
    return newCat;
  };

  const updateCategory = async (id, data) => {
    const updated = await categoriesAPI.update(id, data);
    setCategories(prev => prev.map(c => c.id === id ? updated : c));
    return updated;
  };

  const deleteCategory = async (id) => {
    await categoriesAPI.delete(id);
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const updateStoreInfo = async (data) => {
    await storeAPI.update(data);
    setStoreInfo(prev => ({ ...prev, ...data }));
  };

  return (
    <StoreContext.Provider value={{
      products, categories, storeInfo, loading, error,
      addProduct, updateProduct, deleteProduct,
      addCategory, updateCategory, deleteCategory,
      updateStoreInfo, reload: loadAll,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
