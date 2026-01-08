import React from 'react'
import players from '../component/players.js'
import Player from '../component/player.jsx'

const PlayersList = () => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent:"center" }}>
        {players.map((p, index) => (
            <Player key={index} {...p} />
        ))}
    </div>
  )
}

export default PlayersList