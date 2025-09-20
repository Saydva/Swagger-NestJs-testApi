type Product = {
  name: string;
  description: string;
  price: number;
};

const ProductCard = ({ name, description, price }: Product) => {
  return (
    <div className="card w-96 bg-base-100 card-xs shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{description}</p>
        <div className="justify-end card-actions">
          <button className="btn btn-primary">{price}</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
