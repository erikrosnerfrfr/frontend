import axios from 'axios'

const API_URL = 'http://localhost:8080/api' // Anpassen an dein Backend

export const login = async (username: string, password: string) => {
  const credentials = btoa(`${username}:${password}`)
  
  try {
    const response = await axios.get(`${API_URL}/login`, {
      headers: {
        'Authorization': `Basic ${credentials}`
      }
    })
    
    // Annahme: Backend gibt Token im Header oder Body zurück
    const token = response.data.token || response.headers['authorization']
    return { success: true, token }
  } catch (error) {
    return { success: false, error: 'Login fehlgeschlagen' }
  }
}