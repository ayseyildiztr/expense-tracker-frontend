import PropTypes from "prop-types";
import { moneyFormat } from "../utils/helpers";

function BasketItem({ basketItem }) {
  return (
    <li className="basket-item">
      <div className="basket-item-details">
        <span className="basket-item-name">{basketItem.title}</span>
        <span className="basket-item-quantity">
          ${moneyFormat(basketItem.price)} × {basketItem.count}
        </span>
      </div>
      <strong>${moneyFormat(basketItem.price * basketItem.count)}</strong>
    </li>
  );
}

BasketItem.propTypes = {
  basketItem: PropTypes.shape({
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    count: PropTypes.number.isRequired,
  }).isRequired,
};

export default BasketItem;
