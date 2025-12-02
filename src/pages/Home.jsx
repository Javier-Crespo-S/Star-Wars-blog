import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Card } from "../components/Card";    
import { CardDetailModal } from "../components/CardModal.jsx";
import { getCharacterList, getVehicleList, getPlanetList } from "../Fetch.js";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  const updateData = async () => {
    
    const characters = await getCharacterList();
    dispatch({ type: 'update_character_list', payload: characters });

    const vehicles = await getVehicleList();
    dispatch({ type: 'update_vehicle_list', payload: vehicles });

    const planets = await getPlanetList();
    dispatch({ type: 'update_planet_list', payload: planets });
  };

  useEffect(() => {
    updateData();
  }, []);

  return (
    <>

      <h2>Main Characters</h2>
      <div className="content-row d-flex flex-row flex-nowrap overflow-auto gap-3">
        {store.characterList.map((character, i) => (
          <Card 
            key={i} 
            title={character.name}
            imgURL={character.image}
            character={character}
          >
            <ul>
              <li>Height: {character.height}</li>
              <li>Mass: {character.mass}</li>
              <li>Homeworld: {character.homeworld}</li>
            </ul>
          </Card>
        ))}
      </div>

      <CardDetailModal />

      <h2>Amazing Vehicles</h2>
      <div className="content-row d-flex flex-row flex-nowrap overflow-auto gap-3">
        {store.vehicleList.map(vehicle => (
          <Card 
            key={vehicle._id} 
            title={vehicle.name} 
            imgURL={vehicle.image} 
            vehicle={vehicle} 
          >
            <p>Description: Coming soon</p>
          </Card>
        ))}
      </div>

      <h2>Fantastic Locations</h2>
      <div className="content-row d-flex flex-row flex-nowrap overflow-auto gap-3">
        {store.planetList.map(planet => (
          <Card 
            key={planet._id} 
            title={planet.name} 
            imgURL={planet.image} 
            planet={planet}
          >
            <p>Description: Coming soon</p>
          </Card>
        ))}
      </div>
    </>
  );
};
