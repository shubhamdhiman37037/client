import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const containerStyle = {
    width: '100%',
    height: '400px'
};

const ViewMap = ({ lat, lng }) => {
    const center = {
        lat: parseFloat(lat) || 0,
        lng: parseFloat(lng) || 0
    };
    console.log(lat, lng)
    return (
        <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={14}
            >

            </GoogleMap>
        </LoadScript>
    );
};

export default ViewMap;
