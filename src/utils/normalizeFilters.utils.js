function normalizeJobFilters(filters){
    return {
        companyId: filters.companyId || null,
        title: filters.title || null,
        experience: filters.experience || null,
        nivel: filters.nivel || null,
        remote: filters.remote || null,
        status: filters.status || null,
        country: filters.country || null,
        state: filters.state || null,
        city: filters.city || null,
        page: filters.page || 1
    }
}


module.exports = { normalizeJobFilters }