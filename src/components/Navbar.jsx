import imgLogo from "./../assets/logo.png"

function Navbar() {
  return (
    <div className="static top-0 bg-primary py-4 px-10 border-b-2 border-accent shadow-lg flex justify-between items-center">
      <span className="text-3xl font-bold text-white flex items-center gap-3">
        <img src={imgLogo} alt="logo" className="h-10 w-10 inline-block" />
        Rent a Car
      </span>
    </div>
  );
}

export default Navbar;
