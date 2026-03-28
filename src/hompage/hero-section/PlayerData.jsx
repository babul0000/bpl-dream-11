import { useState } from "react";
import { FaUser } from "react-icons/fa";
import Players from "./Players";


const PlayerData = ({player, setCount, coin, setSelectedPlayers, selectedPlayers}) => {
    // console.log(player);
    const [isSelected, setIsSelected] = useState(false)

    const handleClick = () => {
        const newCoin = coin - player.price
        if(newCoin >= 0) {
            
            

            setCount(coin - player.price)
            
        }else{
            alert("not enuf buy this player")
            return;
        }
        alert(`${player.name} is selected`)
        setIsSelected(true)

        setSelectedPlayers([...selectedPlayers, player])
        
        
        
            
    }
    
    
    return (
        <div className="border-1 border-gray-300 shadow-md m-5 p-5 rounded-xl ">
            <div> 
                <img className="w-60 h-50 mx-auto" src={player.image} alt="" />
            </div>
            <div className="my-4">
                <h2 className="text-2xl font-bold flex gap-5 items-center"> <FaUser></FaUser>{player.name}</h2>
            </div>

            <div className="flex justify-between">
                <h2 className="text-2xl font-semibold">{player.country}</h2>
                <button className="btn">{player.role}</button>
            </div>

            <div className="divider w-[95%] mx-auto"></div>

            <h2 className="text-md text-gray-500">Rating</h2>
            
            <div className="flex justify-between my-5">
                <h2 className="text-xl font-bold">{player.battingStyle}</h2>
                <h2 className="text-lg text-gray-500">{player.bowlingStyle}</h2>
            </div>
            <div className="flex justify-between">
                <h2 className="text-xl font-bold">price: {player.price}</h2>

                <button  
                className="px-3 py-2  shadow-sm font-medium"

                onClick={handleClick}
                disabled={isSelected}
                
                >
                    {isSelected === true ? "Selected" : "Choose Player"}</button>
            </div>

        </div>
    );
};

export default PlayerData;