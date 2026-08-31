import { useState } from 'react'
import './comp.css'
import Button from './Button.jsx'
function Card() {

  const [num, setNum] = useState(
    Math.floor(Math.random() * 10) + 1
  )

  const generateNumber = () => {
    const newNum = Math.floor(Math.random() * 10) + 1
    setNum(newNum)
  }

  return (
    <>
      <div>
        <h1>Learn React in simple way</h1>

        <p>
          Ye heading export ho rhi ha component folder ki comp.jsx file se
        </p>

        <div className="randomNum">
          <h1>{num}</h1>
        </div>

        <Button generateNumber={generateNumber} />
      </div>
    </>
  )
}

export default Card



