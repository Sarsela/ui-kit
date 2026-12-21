import React, { useState, useEffect, useMemo } from 'react'
import part1 from './assets/part1.png'
import part2 from './assets/part2.png'
import part3 from './assets/part3.png'
import part4 from './assets/part4.png'
import './App.css'
import Sidebar from './Sidebar'
import UserCarousel from './UserCarousel'
import Filters from './Filters'
import UserModal from './UserModal'

function App() {
  const initialForFilters = { search: '', gender: 'all', country: 'all', ageSort: 'none' }
  const images = [part1, part2, part3, part4]
  const itemPerView = 6

  function getRandomPair(images) {
  const shuffled = [...images].sort(() => Math.random() - 0.5)
  return { left: shuffled[0], right: shuffled[1] }
}

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [draftFilters, setDraftFilters] = useState(initialForFilters)
  const [appliedFilters, setAppliedFilters] = useState(initialForFilters)
  const [imagePair] = useState(() => getRandomPair(images))
  const [startIndex, setStartIndex] = useState(0)

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=300')
    .then((res) => {
      if(!res.ok) throw new Error('Не удалось загрузить пользователей')
        return res.json()
    })
    .then((data) => { setUsers(data.results)
      console.log('Ответ от сервера:', data.results[0])
  })
    .catch((err) => {setError(err.message)})
    .finally(() => {setLoading(false)})
  }, [])

  const countries = useMemo(() => 
  [...new Set(users.map((u) => u.location.country))].sort(), [users])

  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const fullName = `${user.name.first} ${user.name.last}`.toLowerCase()
        const email = user.email.toLowerCase()
        const query = appliedFilters.search.toLowerCase().trim()
        const matchesSearch = !query || fullName.includes(query) || email.includes(query)
        const matchesGender =
          appliedFilters.gender === 'all' || user.gender === appliedFilters.gender
        const matchesCountry =
          appliedFilters.country === 'all' || user.location.country === appliedFilters.country
        return matchesSearch && matchesGender && matchesCountry
      })
      .sort((a, b) => {
        if (appliedFilters.ageSort === 'asc') return a.dob.age - b.dob.age
        if (appliedFilters.ageSort === 'desc') return b.dob.age - a.dob.age
        return 0
      })
  }, [users, appliedFilters])

    const visibleUsers = useMemo(() => {
    if (filteredUsers.length === 0) return []
    const count = Math.min(itemPerView, filteredUsers.length)
    return Array.from({ length: count }, (_, i) =>
      filteredUsers[(startIndex + i) % filteredUsers.length]
    )
  }, [filteredUsers, startIndex])

    useEffect(() => { setStartIndex(0); }, [appliedFilters])

    const handleApplyFilters = () => setAppliedFilters(draftFilters)

    const handleResetFilters = () => {
    setDraftFilters( initialForFilters);
    setAppliedFilters( initialForFilters);
  }
    const handleNext = () => {
    if (filteredUsers.length === 0) return
    setStartIndex((prev) => (prev + itemPerView) % filteredUsers.length)
  };
  const handlePrev = () => {
    if (filteredUsers.length === 0) return
    setStartIndex(
      (prev) => (prev - itemPerView + filteredUsers.length) % filteredUsers.length
    )
  }

  if (loading) return <div style={{ padding: 40 }}>Идёт загрузка...</div>
  if (error) return <div style={{ padding: 40, color: 'red' }}>Ошибка: {error}</div>


     return (<>
    <div className="app-layout">
      <img src={imagePair.left} alt='' className='image image--left' />
      <img src={imagePair.right} alt='' className='image image--right' />

    <Sidebar foundCount={filteredUsers.length}/>

    <main className="main">
      <div className="main__content">
      <div className="main__header">
      <h1 className="main__title">
        Пользователи
      </h1>
      </div>

        <Filters
            draftFilters={draftFilters}
            setDraftFilters={setDraftFilters}
            countries={countries}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
          />

         <UserCarousel
            users={visibleUsers}
            onPrev={handlePrev}
            onNext={handleNext}
            onSelect={setSelectedUser}
          />

          <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      </div>
    </main>
    </div>
</>)
}

export default App
