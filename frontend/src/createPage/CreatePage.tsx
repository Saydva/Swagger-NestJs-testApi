import { useProductStore } from '../store/product.store';

const CreatePage = () => {
  const { name, description, price, setName, setDescription, setPrice, reset } =
    useProductStore();
  return (
    <div className="flex flrex-col items-center m-3 p-3 border border-gray-300 rounded-lg shadow-lg">
      <form className=" w-3/4">
        <fieldset className="fieldset">
          <legend className="fieldset-legend">What is name of product?</legend>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            className="input"
            placeholder="Type here"
          />
          <p className="label">Optional</p>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            What is description of product
          </legend>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input h-24"
            placeholder="Type here"
          />
          <p className="label">Optional</p>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            What is price of product ?
          </legend>
          <input
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            type="number"
            className="input"
            placeholder="Type here"
          />
          <p className="label">Optional</p>
        </fieldset>
        <button
          className="btn btn-primary m-3"
          onClick={(e) => {
            (e.preventDefault(),
              console.log(
                'name :' + name,
                'description :' + description,
                'price :' + price,
              ),
              reset());
          }}
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default CreatePage;
