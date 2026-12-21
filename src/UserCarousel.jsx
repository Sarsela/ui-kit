import UserCard from './UserCard';
import './UserCarousel.css';

export default function UserCarousel({ users, onPrev, onNext, onSelect }) {
  if (users.length === 0) {
    return <p className="empty-state">Пользователь не найден.</p>;
  }

  return (
    <div className="carousel">
      <button className="carousel__btn" onClick={onPrev}>←</button>
      <div className="users-grid">
        {users.map((user) => (
          <UserCard
            key={user.login.uuid}
            user={user}
            onClick={() => onSelect(user)}
          />
        ))}
      </div>
      <button className="carousel__btn" onClick={onNext}>→</button>
    </div>
  );
}