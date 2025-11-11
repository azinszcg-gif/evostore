import React, { useState, useEffect, useCallback } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const defaultCenter = {
  lat: -6.2088,
  lng: 106.8456
};

function App() {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    lat: '',
    lng: '',
    address: ''
  });

  useEffect(() => {
    const savedContacts = localStorage.getItem('phoneTrackerContacts');
    if (savedContacts) {
      setContacts(JSON.parse(savedContacts));
    }
  }, []);

  useEffect(() => {
    if (contacts.length > 0) {
      localStorage.setItem('phoneTrackerContacts', JSON.stringify(contacts));
    }
  }, [contacts]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newContact = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
      position: {
        lat: parseFloat(formData.lat),
        lng: parseFloat(formData.lng)
      },
      address: formData.address,
      createdAt: new Date().toISOString()
    };

    setContacts(prev => [...prev, newContact]);
    setFormData({
      name: '',
      phone: '',
      lat: '',
      lng: '',
      address: ''
    });
    setShowForm(false);
    setMapCenter(newContact.position);
  };

  const handleDeleteContact = (id) => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
    if (selectedContact?.id === id) {
      setSelectedContact(null);
    }
  };

  const handleContactClick = (contact) => {
    setMapCenter(contact.position);
    setSelectedContact(contact);
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phone.includes(searchQuery)
  );

  const onMapClick = useCallback((e) => {
    if (showForm) {
      setFormData(prev => ({
        ...prev,
        lat: e.latLng.lat().toFixed(6),
        lng: e.latLng.lng().toFixed(6)
      }));
    }
  }, [showForm]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-96 bg-white shadow-lg flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
          <h1 className="text-2xl font-bold mb-2">📍 Phone Tracker</h1>
          <p className="text-blue-100 text-sm">Lacak lokasi kontak Anda</p>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b">
          <input
            type="text"
            placeholder="Cari nama atau nomor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Add Contact Button */}
        <div className="p-4 border-b">
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-md"
          >
            {showForm ? '✕ Tutup Form' : '+ Tambah Kontak'}
          </button>
        </div>

        {/* Add Contact Form */}
        {showForm && (
          <div className="p-4 border-b bg-blue-50">
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nama kontak"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+62 xxx xxxx xxxx"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    name="lat"
                    value={formData.lat}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="-6.2088"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    name="lng"
                    value={formData.lng}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="106.8456"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Alamat lengkap"
                  rows="2"
                />
              </div>
              <p className="text-xs text-gray-600">💡 Klik pada peta untuk mengisi koordinat</p>
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                Simpan Kontak
              </button>
            </form>
          </div>
        )}

        {/* Contact List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredContacts.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <p className="text-4xl mb-2">📱</p>
              <p>Belum ada kontak tersimpan</p>
            </div>
          ) : (
            filteredContacts.map(contact => (
              <div
                key={contact.id}
                className={`bg-white border-2 rounded-lg p-4 cursor-pointer transition duration-200 hover:shadow-md ${
                  selectedContact?.id === contact.id ? 'border-blue-500 shadow-md' : 'border-gray-200'
                }`}
                onClick={() => handleContactClick(contact)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{contact.name}</h3>
                    <p className="text-blue-600 text-sm font-medium">{contact.phone}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteContact(contact.id);
                    }}
                    className="text-red-500 hover:text-red-700 text-xl"
                  >
                    ×
                  </button>
                </div>
                {contact.address && (
                  <p className="text-gray-600 text-sm">{contact.address}</p>
                )}
                <p className="text-gray-400 text-xs mt-2">
                  📍 {contact.position.lat.toFixed(4)}, {contact.position.lng.toFixed(4)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={mapCenter}
            zoom={13}
            onClick={onMapClick}
            options={{
              streetViewControl: false,
              mapTypeControl: true,
              fullscreenControl: true,
            }}
          >
            {contacts.map(contact => (
              <Marker
                key={contact.id}
                position={contact.position}
                onClick={() => setSelectedContact(contact)}
                icon={{
                  url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#2563eb">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  `),
                  scaledSize: new window.google.maps.Size(32, 32)
                }}
              />
            ))}

            {selectedContact && selectedContact.position && (
              <InfoWindow
                position={selectedContact.position}
                onCloseClick={() => setSelectedContact(null)}
                options={{
                  pixelOffset: new window.google.maps.Size(0, -30)
                }}
              >
                <div className="p-2">
                  <h3 className="font-bold text-gray-800 mb-1">{selectedContact.name}</h3>
                  <p className="text-blue-600 font-medium text-sm mb-1">{selectedContact.phone}</p>
                  {selectedContact.address && (
                    <p className="text-gray-600 text-sm">{selectedContact.address}</p>
                  )}
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>

        {/* Info Box */}
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-sm">
          <h2 className="font-bold text-gray-800 mb-2">ℹ️ Cara Penggunaan</h2>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Klik "Tambah Kontak" untuk menambah kontak baru</li>
            <li>• Klik pada peta untuk mengisi koordinat otomatis</li>
            <li>• Klik marker di peta untuk melihat detail kontak</li>
            <li>• Klik kontak di sidebar untuk fokus ke lokasi</li>
          </ul>
          <p className="text-xs text-amber-600 mt-3 font-medium">
            ⚠️ Ganti YOUR_GOOGLE_MAPS_API_KEY dengan API key Anda
          </p>
        </div>

        {/* Stats */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
          <p className="text-sm text-gray-600">
            Total Kontak: <span className="font-bold text-blue-600">{contacts.length}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
