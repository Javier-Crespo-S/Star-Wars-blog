import { Link } from "react-router-dom";
import	{ Favorites } from "./Favorites";

export const Navbar = () => {
	return (
		<nav className="navbar">
			<div className="navbar-container d-flex justify-content-between align-items-center w-100 px-3">
				
				<Link to="/" className="navbar-logo mb-0 h1">
					<img src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg" alt="Star Wars Logo" />
				</Link>
				<Favorites />
				
			</div>
		</nav>
	);
};
