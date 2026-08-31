import React from 'react'
import Card from './props/card.jsx'
const App = () => {
  return (
    <div className='par'>
      <Card
        user='Hammad'
        age={19}
        img="https://static.vecteezy.com/system/resources/previews/023/741/129/original/tiktok-logo-icon-social-media-icon-free-png.png" />
      <Card
        user='Pubg Mobile'
        age={16}
        img="https://static.vecteezy.com/system/resources/previews/023/741/129/original/tiktok-logo-icon-social-media-icon-free-png.png" />
      <Card
        user='Farooq ahmed'
        age={0}
        img="https://static.vecteezy.com/system/resources/previews/023/741/129/original/tiktok-logo-icon-social-media-icon-free-png.png"
      />
       <Card
        user='Ronaldo'
        age={39}
        img="https://static.vecteezy.com/system/resources/previews/023/741/129/original/tiktok-logo-icon-social-media-icon-free-png.png"
      />
    </div>
  )
}

export default App;