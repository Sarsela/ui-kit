import React from 'react';
import Modal from './Modal.jsx';
import Button from './Button.jsx';
import GenderBadge from './GenderBadge.jsx';
import './UserModal.css';

export default function UserModal({ user, onClose }) {
  return (
    <Modal open={Boolean(user)} onClose={onClose}>
      {user && (
        <div>
          <div className="modal-head">
            <img src={user.picture.large} alt="" className="modal-avatar" />
            <div>
              <h2 className="modal-name">
                {user.name.first} {user.name.last}
              </h2>
              <div className="modal-meta">
                <GenderBadge gender={user.gender} /> · {user.dob.age} лет
              </div>
            </div>
          </div>
          <div className="modal-body">
            <div><strong>Email:</strong> {user.email}</div>
            <div><strong>Телефон:</strong> {user.phone}</div>
            <div><strong>Сотовый:</strong> {user.cell}</div>
            <div>
              <strong>Адрес:</strong> {user.location.street.number}{' '}
              {user.location.street.name}, {user.location.city},{' '}
              {user.location.country}
            </div>
            <div>
              <strong>Зарегистрирован:</strong>{' '}
              {new Date(user.registered.date).toLocaleDateString('ru-RU')}
            </div>
          </div>
          <div className="modal-actions">
            <Button variant="outline" onClick={onClose}>Закрыть</Button>
          </div>
        </div>
      )}
    </Modal>
  )
}