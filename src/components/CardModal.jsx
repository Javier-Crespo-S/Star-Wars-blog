import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const CardDetailModal = () => {
  const { store, dispatch } = useGlobalReducer();
  const card = store.selectedCard;

  if (!card || !card.character) return null;
  const data = card.character;

  const closeModal = () => {
    dispatch({ type: 'close_card' });
  };

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{data.name}</h5>
            <button type="button" className="btn-close" onClick={closeModal}></button>
          </div>
          <div className="modal-body">
            <img 
            src={data.image} 
            className="img-fluid" 
            alt={data.name} />
            <ul>
              {data.born && <li>Born: {data.born}</li>}
              {data.died && <li>Died: {data.died}</li>}
              {data.cybernetics && <li>Cybernetics: {data.cybernetics}</li>}
              {data.masters && (
                <li>
                  Masters:
                  <ul>{data.masters.map((masters, i) => <li key={i}>{masters}</li>)}</ul>
                </li>
              )}
              {data.apprentices && (
                <li>
                  Apprentices:
                  <ul>{data.apprentices.map((apprentices, i) => <li key={i}>{apprentices}</li>)}</ul>
                </li>
              )}
              {data.hairColor && <li>Hair Color: {data.hairColor}</li>}
              {data.skinColor && <li>Skin Color: {data.skinColor}</li>}
              {data.species && <li>Species: {data.species}</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
