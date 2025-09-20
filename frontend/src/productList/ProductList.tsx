import { useEffect, useState } from "react";
import { ProductApi, type Product, Configuration } from "../api";
import ProductCard from "../productCard/ProductCard";
const ProductList = () => {
  const api = new ProductApi(
    new Configuration({ basePath: "http://localhost:3000" })
  );
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.productControllerFindAll().then((response) => {
      setProducts(response.data);
      console.log(response.data);
    });
  }, []);

  return (
    <>
      {products.map((p) => (
        <div key={p.name.length} className="m-2">
          <ProductCard
            name={p.name}
            description={p.description}
            price={p.price}
          />
        </div>
      ))}
    </>
  );
};

export default ProductList;
