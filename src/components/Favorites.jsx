import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Favorites = () => {
  const { store, dispatch } = useGlobalReducer();

  const removeFavorite = (name) => {
    dispatch({ type: 'remove_favorite', payload: { name } });
  };

  return (
    <div className="dropdown">
      <button
        className="button-favorites btn bg-link dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        Favorites
         <img 
            src="https://i.pinimg.com/736x/1b/c8/4a/1bc84accb807298d7aba1420b18975a2.jpg" 
            alt="icon" 
          />
      </button>
      <ul className="dropdown-menu">
        {store.favoriteList.map((item, index) => (
            <li 
            key={index} 
            className="d-flex justify-content-between align-items-center px-2">
                <span 
                className="dropdown-item">
                  {item.name}
                  </span>
                <button 
                  className="btn btn-sm btn-danger" 
                  onClick={() => removeFavorite(item.name)}
                >
                  X
                </button>
            </li>
        ))}
      </ul>
    </div>
  );
};
