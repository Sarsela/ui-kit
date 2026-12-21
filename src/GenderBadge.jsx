import './GenderBadge.css'
function GenderBadge({ gender }) {
  const isFemale = gender === 'female';
  return (
    <span className={`badge ${isFemale ? 'badge--female' : 'badge--male'}`}>
      {isFemale ? '♀ Женщина' : '♂ Мужчина'}
    </span>
  );
}
export default GenderBadge