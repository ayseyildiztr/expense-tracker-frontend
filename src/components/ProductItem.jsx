import PropTypes from "prop-types";
import { FiMinus, FiPlus } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { addBasket, removeBasket } from "../redux/productSlice";
import { moneyFormat } from "../utils/helpers";

function ProductItem({ product }) {
  const dispatch = useDispatch();
  const { basket, totalAmount, money } = useSelector((store) => store.product);
  const currentProduct = basket.find((item) => item.id === product.id);
  const count = currentProduct?.count ?? 0;
  const canAfford = money - totalAmount >= product.price;

  const buy = () => {
    dispatch(
      addBasket({
        id: product.id,
        title: product.title,
        price: product.price,
        count: 1,
      })
    );
  };

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.title} />
        {count > 0 && <span className="product-owned">{count} adet</span>}
      </div>
      <div className="product-card-content">
        <div className="product-details">
          <h3>{product.title}</h3>
          <p>${moneyFormat(product.price)}</p>
        </div>
        <div className="product-actions">
          <button
            className="quantity-button"
            type="button"
            onClick={() => dispatch(removeBasket(product))}
            disabled={count === 0}
            aria-label={`${product.title} ürününden bir adet çıkar`}
          >
            <FiMinus aria-hidden="true" />
          </button>
          <span className="quantity-value" aria-label={`${count} adet sepette`}>
            {count}
          </span>
          <button
            className="quantity-button quantity-button-add"
            type="button"
            onClick={buy}
            disabled={!canAfford}
            aria-label={`${product.title} ürününden bir adet ekle`}
          >
            <FiPlus aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductItem;
