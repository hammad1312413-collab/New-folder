import './btn.css'
function Button({ generateNumber }) {
  return (
    <button onClick={generateNumber}>
      Generate Number
    </button>
  )
}

export default Button
