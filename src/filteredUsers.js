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

  