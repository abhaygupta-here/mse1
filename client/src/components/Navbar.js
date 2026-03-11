import { Link } from "react-router-dom";

function Navbar() {

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/login";
  };

  return (

    <nav className="navbar navbar-dark bg-dark navbar-expand">

      <div className="container">

        <Link className="navbar-brand" to="/">
          HouseRent
        </Link>

        <div>

          <Link className="btn btn-light m-1" to="/">
            Home
          </Link>

          {!token && (
            <>
              <Link className="btn btn-light m-1" to="/login">
                Login
              </Link>

              <Link className="btn btn-light m-1" to="/register">
                Register
              </Link>
            </>
          )}

          {token && (
            <>
              <Link className="btn btn-light m-1" to="/add">
                Add
              </Link>

              <Link className="btn btn-light m-1" to="/my">
                My Houses
              </Link>

              <button
                className="btn btn-danger m-1"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>

    </nav>

  );
}

export default Navbar;