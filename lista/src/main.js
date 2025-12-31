import L from "leaflet";
import "./style.css";
/* === INICJALIZACJA MAPY === */
const map = L.map("map").setView([0, 0], 2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

/* === POBIERANIE UŻYTKOWNIKÓW === */
async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  users.forEach((user) => {
    const lat = Number(user.address.geo.lat);
    const lng = Number(user.address.geo.lng);

    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(
        `<strong>${user.name}</strong><br/>Miasto: ${user.address.city}`
      );
  });
}

getUsers();
