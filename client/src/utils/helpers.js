export const formatPrice = (price) => {
  if (!price) return 'Price on Request'
  return price
}

export const getStatusColor = (status) => {
  switch (status) {
    case 'Ready To Move': return 'success'
    case 'Under Construction': return 'warning'
    case 'New Launch': return 'primary'
    case 'Upcoming': return 'secondary'
    default: return 'secondary'
  }
}

export const getStatusClass = (status) => {
  switch (status) {
    case 'Ready To Move': return 'status-ready'
    case 'Under Construction': return 'status-construction'
    case 'New Launch': return 'status-launch'
    default: return 'status-upcoming'
  }
}

export const truncate = (str, n) => {
  if (!str) return ''
  return str.length > n ? str.substr(0, n - 1) + '...' : str
}

export const getCityImage = (city) => {
  const images = {
    Pune: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600',
    Mumbai: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600',
    Hyderabad: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=600',
    Bengaluru: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600',
    Delhi: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600',
    Noida: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600',
    Gurugram: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=600',
    Ahmedabad: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600',
    Chennai: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600',
    Nashik: 'https://images.unsplash.com/photo-1565402170291-8491f14678db?w=600',
  }
  return images[city] || 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600'
}

export const amenityIcons = {
  'Clubhouse': '🏛️',
  'Swimming Pool': '🏊',
  'Gymnasium': '💪',
  'Indoor Games Room': '🎮',
  'Jogging Track': '🏃',
  'Cycling Track': '🚴',
  "Kids' Play Area": '🎠',
  'Landscaped Garden': '🌿',
  'CCTV Security': '📷',
  'EV Charging Stations': '⚡',
  'Solar Power': '☀️',
  'Smart Home Features': '🏠',
  'Power Backup': '🔋',
  'Visitor Parking': '🅿️',
  'Rainwater Harvesting': '💧',
  'Amphitheatre': '🎭',
  'Yoga Deck': '🧘',
  'Senior Citizen Zone': '👴',
  'Co-working Space': '💻',
  'Rooftop Garden': '🌸',
}

export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}
