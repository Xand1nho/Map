import s from './App.module.css'

import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";

import { MapContainer,TileLayer, Marker, Popup } from 'react-leaflet'

function App() {

  const position = [-25.5934677,-49.3348188]

  return (
    <div className={s.wrapAll}>
      <h1>Mapa do LeaftLet</h1>
      <div className={s.wrapMap}>
        <MapContainer style={{width: "100%", height: "100%"}} center={position} zoom={13} scrollWheelZoom={false}>
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    <Marker position={position}>
      <Popup>
        A pretty CSS3 popup. <br /> Easily customizable.
      </Popup>
    </Marker>
  </MapContainer>
      </div>
    </div>
  )
}

export default App