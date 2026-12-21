const visibleUsers = useMemo(() => {
    if (filteredUsers.length === 0) return [];
    const count = Math.min(ITEMS_PER_VIEW, filteredUsers.length);
    return Array.from({ length: count }, (_, i) =>
      filteredUsers[(startIndex + i) % filteredUsers.length]
    );
  }, [filteredUsers, startIndex]);