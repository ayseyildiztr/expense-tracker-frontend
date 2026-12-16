import { useEffect } from "react";
import { FiCreditCard, FiTrendingUp } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { calculateBasket } from "../redux/productSlice";
import { moneyFormat } from "../utils/helpers";

function Header() {
  const { money, basket, totalAmount } = useSelector((store) => store.product);
  const dispatch = useDispatch();
  const remaining = money - totalAmount;
  const spentPercentage = Math.min((totalAmount / money) * 100, 100);

  useEffect(() => {
    dispatch(calculateBasket());
  }, [basket, dispatch]);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="/" aria-label="Bütçe — ana sayfa">
          <span className="brand-mark">
            <FiCreditCard />
          </span>
          <span>Bütçe<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-note">
          <span className="status-dot" />
          Bütçen güvende
        </div>
      </div>

      <section className="budget-card" aria-label="Bütçe özeti">
        <div className="budget-card-top">
          <div>
            <p className="budget-label">KULLANILABİLİR BÜTÇE</p>
            <p className="remaining-amount">${moneyFormat(remaining)}</p>
          </div>
          <div className="budget-icon" aria-hidden="true">
            <FiTrendingUp />
          </div>
        </div>

        <div
          className="budget-progress"
          role="progressbar"
          aria-label="Harcanan bütçe"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={Math.round(spentPercentage)}
        >
          <span style={{ width: `${spentPercentage}%` }} />
        </div>
        <div className="budget-meta">
          <span>${moneyFormat(totalAmount)} harcandı</span>
          <span>Toplam bütçe ${moneyFormat(money)}</span>
        </div>
      </section>
    </header>
  );
}

export default Header;
