import React, { use } from 'react';
import PlayerData from './PlayerData';

const Players = ({playerData, setCount, coin, setSelectedPlayers, selectedPlayers}) => {
    const playerType = playerData;
    return (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-11/12 mx-auto">
                        {
                            playerType.map(player => <PlayerData key={player.id} player={player} setCount={setCount} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers} coin={coin}></PlayerData>)
                        }
                    </div>
    );
};

export default Players;