export const API = {
  get: (path) => fetch('http://localhost:8080/api/rooms' + path),
  post: (path, body) => fetch('http://localhost:8080/api/rooms' + path, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)}),
  put: (path, body) => fetch('http://localhost:8080/api/rooms' + path, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)}),
  delete: (path) => fetch('http://localhost:8080/api/rooms' + path, { method: 'DELETE' })
};
