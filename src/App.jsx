import { useEffect } from "react";
import { FiArrowUpRight, FiPackage, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import Header from "./components/Header";
import ProductItem from "./components/ProductItem";
import BasketItem from "./components/BasketItem";
import { clearBasket, fillState } from "./redux/productSlice";
import { moneyFormat } from "./utils/helpers";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const { products, basket, totalAmount } = useSelector((store) => store.product);
  const itemCount = basket.reduce((count, item) => count + item.count, 0);

  useEffect(() => {
    dispatch(fillState());
  }, [dispatch]);

  return (
    <div className="app-shell">
      <Header />

      <main className="dashboard">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">KİŞİSEL BÜTÇE PANELİ</p>
            <h1>Harcamalarını kontrol altında tut.</h1>
            <p className="welcome-copy">
              İhtiyaçlarını seç, bütçeni takip et ve ne kadar kaldığını anında gör.
            </p>
          </div>
          <div className="welcome-badge" aria-hidden="true">
            <FiShoppingBag />
          </div>
        </section>

        <div className="dashboard-grid">
          <section className="catalog-section" aria-labelledby="catalog-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">ALIŞVERİŞ</p>
                <h2 id="catalog-title">Ürünleri keşfet</h2>
              </div>
              <span className="product-count">{products.length} ürün</span>
            </div>

            <div className="product-grid">
              {products.map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
            </div>
          </section>

          <aside className="basket-panel" aria-labelledby="basket-title">
            <div className="basket-heading">
              <div className="basket-title-wrap">
                <div className="basket-icon">
                  <FiShoppingBag />
                </div>
                <div>
                  <p className="eyebrow">SİPARİŞİN</p>
                  <h2 id="basket-title">Sepet özeti</h2>
                </div>
              </div>
              <span className="basket-count">{itemCount}</span>
            </div>

            {basket.length > 0 ? (
              <ul className="basket-list">
                {basket.map((basketItem) => (
                  <BasketItem key={basketItem.id} basketItem={basketItem} />
                ))}
              </ul>
            ) : (
              <div className="empty-basket">
                <div className="empty-basket-icon">
                  <FiPackage />
                </div>
                <p>Sepetin henüz boş</p>
                <span>Ürün eklediğinde burada görebilirsin.</span>
              </div>
            )}

            <div className="basket-total">
              <span>Toplam tutar</span>
              <strong>${moneyFormat(totalAmount)}</strong>
            </div>
            <button
              className="clear-basket-button"
              type="button"
              onClick={() => dispatch(clearBasket())}
              disabled={basket.length === 0}
            >
              <FiTrash2 aria-hidden="true" />
              Sepeti temizle
              <FiArrowUpRight className="clear-button-arrow" aria-hidden="true" />
            </button>
          </aside>
        </div>

        <footer className="dashboard-footer">
          <span>Alışveriş simülatörü</span>
          <span>Bütçeni akıllıca kullan.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
