import "../App.css";

type ProductProps = {
  title: string;
  price: number;
  inStock: boolean;
};

const ProductCard = ({ title, price, inStock }: ProductProps) => {
  return (
    <div className="card">
      <h2 className="title">{title}</h2>
      <p className="price">Price: ₹{price}</p>

      {inStock ? (
        <p className="stock green">In Stock</p>
      ) : (
        <p className="stock red">Out of Stock</p>
      )}
    </div>
  );
};

export default ProductCard;