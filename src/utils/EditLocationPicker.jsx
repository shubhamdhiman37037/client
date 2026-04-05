import React, { useState } from 'react';
import { LoadScript, Autocomplete } from '@react-google-maps/api';

const EditLocationPicker = ({ onLocationChange }) => {
    const [autocomplete, setAutocomplete] = useState(null);

    const onPlaceChanged = () => {
        if (autocomplete !== null) {
            const place = autocomplete.getPlace();
            const location = place?.geometry?.location;
            const address = place?.formatted_address || place?.name;

            if (location) {
                const newPosition = {
                    lat: location.lat(),
                    lng: location.lng(),
                    address: address || '',
                };
                onLocationChange(newPosition);
            }
        }
    };

    return (
        <LoadScript
            googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
            libraries={['places']}
        >
            <Autocomplete onLoad={setAutocomplete} onPlaceChanged={onPlaceChanged}>
                <input
                    type="text"
                    placeholder="Search location"
                    className="w-full p-2 border rounded"
                />
            </Autocomplete>
        </LoadScript>
    );
};

export default EditLocationPicker;
