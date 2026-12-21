import './Card.css'
function Card({ children, onClick, style }) {
  return (
    <div className="card" onClick={onClick} style={style}>
      {children}
    </div>
  )
}
export default Card