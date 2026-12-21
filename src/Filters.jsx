import Input from './Input';
import Button from './Button';
import Select  from './Select';
import './Filters.css';

export default function Filters({
  draftFilters,
  setDraftFilters,
  countries,
  onApply,
  onReset,
}) {
  return (
    <div className="filters">
      <Input
        className="filters__search"
        placeholder="Найти пользователя..."
        value={draftFilters.search}
        onChange={(val) => setDraftFilters({ ...draftFilters, search: val })}
      />
      <Select
        value={draftFilters.gender}
        onChange={(val) => setDraftFilters({ ...draftFilters, gender: val })}
        options={[
          { value: 'all', label: 'Пол: Любой' },
          { value: 'male', label: 'Мужской' },
          { value: 'female', label: 'Женский' },
        ]}
      />
      <Select
        value={draftFilters.country}
        onChange={(val) => setDraftFilters({ ...draftFilters, country: val })}
        options={[
          { value: 'all', label: 'Страна: Любая' },
          ...countries.map((c) => ({ value: c, label: c })),
        ]}
      />
      <Select
        value={draftFilters.ageSort}
        onChange={(val) => setDraftFilters({ ...draftFilters, ageSort: val })}
        options={[
          { value: 'none', label: 'Возраст: Любой' },
          { value: 'asc', label: 'Сначала моложе' },
          { value: 'desc', label: 'Сначала старше' },
        ]}
      />
      <Button variant="outline" onClick={onReset}>↻ Сбросить</Button>
      <Button variant="primary" onClick={onApply}>Применить</Button>
    </div>
  )
}