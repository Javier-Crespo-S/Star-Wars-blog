export const initialStore = () => ({
  favoriteList: [],
  characterList: [],
  planetList: [],
  vehicleList: [],
  selectedCard: null,
});


export default function storeReducer(store, action = {}) {
  switch(action.type) {

    case 'add_favorite':
      if (store.favoriteList.find(item => item.name === action.payload.name)) {
        return store; 
      }
      return { ...store, favoriteList: [...store.favoriteList, action.payload] };

    case 'remove_favorite':
      return {...store, favoriteList: store.favoriteList.filter(item => item.name !== action.payload.name)};

    case 'update_character_list':
      return { ...store, characterList: action.payload }; 

    case 'update_planet_list':
      return { ...store, planetList: action.payload };

    case 'update_vehicle_list':
      return { ...store, vehicleList: action.payload };

    case 'open_card':
      return { ...store, selectedCard: action.payload };
      
    case 'close_card':
      return { ...store, selectedCard: null };

    default:
      throw new Error('Unknown action: ' + action.type);
  }
}
