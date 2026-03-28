import React, { use, useState } from 'react';
import PlayerData from './PlayerData';
import { FaUser } from 'react-icons/fa';
import Players from './Players';
import SelectedPlayers from '../banner/selectedPlayers/SelectedPlayers';

const PlayerCard = ({fetchPromise, setCount, coin, }) => {
    const playerData = use(fetchPromise)
    // console.log(playerData);

    const [selectedType, setSelectedType] = useState("Available")
    console.log(selectedType);

    const [selectedPlayers, setSelectedPlayers] = useState([])
    
    
    return (
        <div className='mb-10'>
            
            <div className='flex justify-between items-center w-11/12 mx-auto'>
                {selectedType === "Available" ? <h2 className=" text-2xl font-bold">Available Players</h2> : <h2 className=" text-2xl font-bold">Selected Players</h2> }
                <div>
                    <button
                    onClick={() => setSelectedType("Available")}
                    className={`btn ${selectedType === "Available" ? "btn-primary" : ""}  rounded-r-none rounded-l-xl`}>Available</button>

                    <button
                    onClick={() => setSelectedType("Selected")}
                    className={`btn ${selectedType === "Selected" ? "btn-primary" : ""}  rounded-l-none rounded-r-xl`}>Selected (0)</button>
                </div>
            </div>
            
            {selectedType === "Available" ? <Players playerData={playerData} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers} setCount={setCount} coin={coin}/> 
            
            : <SelectedPlayers playerData={playerData} selectedPlayers={selectedPlayers}  />}

            {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-11/12 mx-auto">
                {
                    playerData.map(player => <PlayerData key={playerData.id} player={player}/>)
                }
            </div> */}
            
        </div>
    );
};

export default PlayerCard;