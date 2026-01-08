import Map from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

export const MapComponent = () => {
  return (
    <Map
      initialViewState={{
        longitude: 105.924526,
        latitude: 9.1601896,
        zoom: 10,
      }}
      style={{ width: '100%', height: '100%' }}
      mapStyle="https://national.utm.vn:9443/ms-tile-server/styles/dataviz-light/style.json"
    />
  );
};
