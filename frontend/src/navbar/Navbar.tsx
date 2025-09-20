import Button from './Button';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="ml-4 flex gap-2">
        <Button property="btn btn-success" content="Create" />
        <Button property="btn btn-info" content="ProductList" />
      </div>
      <div className="flex-1 self-center text-center">
        <a className="btn btn-ghost text-xl">Simple Api Swagger</a>
      </div>
    </div>
  );
};

export default Navbar;
