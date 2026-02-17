import axios from 'axios';

const api = axios.create({
  // Pastikan port ini (5016) SAMA dengan yang ada di terminal pas kamu dotnet run
  baseURL: 'http://localhost:5016/api', 
});

export default api;