import GenderBadge from './GenderBadge';
import Card from './Card';

import './UserCard.css';

export default function UserCard({ user, onClick }) {
  return (
    <Card className="user-card" onClick={onClick}>
      <img
        src={user.picture.large}
        alt={user.name.first}
        className="user-card__avatar"
      />
      <h3 className="user-card__name">
        {user.name.first} {user.name.last}
      </h3>
      <div className="user-card__meta">
        <GenderBadge gender={user.gender} />   {user.dob.age} лет
      </div>
      <div className="user-card__location">
        {user.location.country}, {user.location.state}
      </div>
      <div className="user-card__email">{user.email}</div>
    </Card>
  )
}