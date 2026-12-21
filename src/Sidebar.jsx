import './Sidebar.css';

export default function Sidebar({ foundCount }) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">Пользователи</h2>
      <div className="sidebar__found">Найдено: {foundCount}</div>
    </aside>
  );
}