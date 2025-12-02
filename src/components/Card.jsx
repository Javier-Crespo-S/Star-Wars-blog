import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Card = ({ imgURL, title, character, vehicle, planet, children }) => {
  const { dispatch } = useGlobalReducer();

  const addFavorite = () => {
    dispatch({ type: 'add_favorite', payload: { name: title } });
  };

  const openCard = () => {
    if (character) {
      dispatch({ type: 'open_card', payload: { character } });
    }
    if (vehicle) {
      dispatch({ type: 'open_card', payload: { vehicle } });
    }
    if (planet) {
      dispatch({ type: 'open_card', payload: { planet } });
    } 
  };

  return (
    <div className="card">
      <div className="card-img-container">
        <img src={imgURL} className="card-img" alt={title} />
      </div>

      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        {children}
      </div>

      <div className="card-footer d-flex gap-1 p-2 justify-content-between">
        <button 
          className="btn btn-secondary" 
          onClick={openCard} 
          disabled={!character} 
        >
          Learn More
        </button>
        <button 
        className="card-footer-favorite btn" 
        onClick={addFavorite}>
          ❤️
        </button>
      </div>
    </div>
  );
};
