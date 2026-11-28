import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { removeUser } from "../../store/userSlice";
import apiCall from "../../utils/axiosInstance";

const Header = () => {
  const userInfo = useSelector((store) => store.user.userInfo);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const logoutDialog = useRef(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    try {
      await apiCall.post("/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      dispatch(removeUser());
      navigate("/login");
    }
  };

  // Helper function to check if a navigation tab is actively selected
  const isActive = (path) => location.pathname === path;

  // Unauthenticated Minimal Navbar View Header
  if (!userInfo) {
    return (
      <header className="navbar partner-header border-b sticky top-0 z-50 h-[4.25rem]">
        <span className="partner-brand">
          Partner
        </span>
      </header>
    );
  }

  const { photoURL, firstName } = userInfo;

  return (
    <header className="navbar partner-header border-b sticky top-0 z-50 h-[4.25rem]">
      {/* Brand Logo Wrapper */}
      <div className="flex-1">
        <Link
          to="/"
          className="partner-brand hover:opacity-80"
        >
          Partner
        </Link>
      </div>

      {/* Main Profile Control Actions Section */}
      <div className="flex gap-3 lg:gap-5 items-center">
        {/* Desktop Context Tab Navigation Links (Hidden on small mobile screens) */}
        <nav className="partner-nav hidden md:flex items-center" aria-label="Main navigation">
          <Link
            to="/"
            aria-current={isActive("/") ? "page" : undefined}
            className="btn btn-ghost btn-sm font-semibold"
          >
            Feed
          </Link>
          <Link
            to="/connections"
            aria-current={isActive("/connections") ? "page" : undefined}
            className="btn btn-ghost btn-sm font-semibold"
          >
            Connections
          </Link>
          <Link
            to="/requests"
            aria-current={isActive("/requests") ? "page" : undefined}
            className="btn btn-ghost btn-sm font-semibold"
          >
            Requests
          </Link>
        </nav>

        {/* User Context Welcome Signature Message */}
        <span className="hidden lg:inline text-sm font-medium text-base-content/80">
          Welcome,{" "}
          <span className="font-semibold">{firstName}</span>
        </span>

        {/* Optimized Touch-Target Profile Avatar Dropdown Menu Container */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            aria-label="Account menu"
            className="btn btn-ghost btn-circle avatar ring ring-base-200 hover:ring-primary/40 focus:ring-primary/60 transition-all duration-300 w-11 h-11"
          >
            <div className="w-10 rounded-full">
              <img
                alt={`${firstName}'s profile`}
                src={photoURL || "https://example.com/default-avatar.png"}
                loading="lazy"
              />
            </div>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-md dropdown-content partner-menu mt-3 w-52 p-2 border focus:outline-none origin-top-right"
          >
            {/* Mobile Header Link Context (Shows active route contextual indicators for phone displays) */}
            <li className="md:hidden border-b border-base-200/60 pb-1.5 mb-1.5 px-3 py-2">
              <span className="text-xs font-bold uppercase tracking-wider text-base-content/40 p-0 block">
                Navigation
              </span>
              <div className="flex flex-col gap-1 mt-1 p-0">
                <Link
                  to="/"
                  aria-current={isActive("/") ? "page" : undefined}
                  className="w-full text-left p-2 rounded-full"
                >
                  Feed
                </Link>
                <Link
                  to="/connections"
                  aria-current={isActive("/connections") ? "page" : undefined}
                  className="w-full text-left p-2 rounded-full"
                >
                  Connections
                </Link>
                <Link
                  to="/requests"
                  aria-current={isActive("/requests") ? "page" : undefined}
                  className="w-full text-left p-2 rounded-full"
                >
                  Requests
                </Link>
              </div>
            </li>

            <li className="md:block">
              <span className="text-xs font-bold uppercase tracking-wider text-base-content/40 px-3 py-1 md:block hidden">
                Account
              </span>
              <Link
                to="/profile"
                aria-current={isActive("/profile") ? "page" : undefined}
                className="flex justify-between items-center rounded-full"
              >
                My Profile
                <span className="hidden">
                  New
                </span>
              </Link>
            </li>

            <li className="md:block">
              <Link
                to="/premium"
                aria-current={isActive("/premium") ? "page" : undefined}
                className="flex justify-between items-center rounded-full"
              >
                Premium
              </Link>
            </li>

            <li className="mt-1 pt-1 border-t border-base-200/60">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => logoutDialog.current.showModal()}
                className="text-error hover:bg-error/10 font-medium active:bg-error/20"
              >
                Log Out
              </button>
            </li>
          </ul>
        </div>
      </div>

      <dialog
        ref={logoutDialog}
        className="partner-panel partner-logout-dialog"
        aria-labelledby="logout-title"
        aria-describedby="logout-description"
        onCancel={(event) => {
          if (isLoggingOut) event.preventDefault();
        }}
      >
        <h2 id="logout-title" className="text-2xl font-extrabold tracking-tight">
          Log out of Partner?
        </h2>
        <p id="logout-description" className="mt-2 text-base text-base-content/75">
          You can sign back in anytime.
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            className="btn partner-quiet-button"
            onClick={() => logoutDialog.current.close()}
            disabled={isLoggingOut}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-error"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? "Logging out…" : "Log out"}
          </button>
        </div>
      </dialog>
    </header>
  );
};

export default Header;
