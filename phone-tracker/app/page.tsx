"use client";

import { useState, useEffect } from "react";
import { Contact } from "@/types/contact";
import ContactForm from "@/components/ContactForm";
import ContactList from "@/components/ContactList";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const savedContacts = localStorage.getItem("contacts");
    if (savedContacts) {
      const parsed = JSON.parse(savedContacts);
      setContacts(parsed);
      setFilteredContacts(parsed);
    }
  }, []);

  useEffect(() => {
    if (contacts.length > 0) {
      localStorage.setItem("contacts", JSON.stringify(contacts));
    }
  }, [contacts]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredContacts(contacts);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = contacts.filter(
        (contact) =>
          contact.name.toLowerCase().includes(query) ||
          contact.phone.includes(query) ||
          contact.email?.toLowerCase().includes(query)
      );
      setFilteredContacts(filtered);
    }
  }, [searchQuery, contacts]);

  const handleAddContact = (contactData: Omit<Contact, "id" | "createdAt" | "updatedAt">) => {
    const newContact: Contact = {
      ...contactData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setContacts([newContact, ...contacts]);
    setShowForm(false);
  };

  const handleUpdateContact = (contactData: Omit<Contact, "id" | "createdAt" | "updatedAt">) => {
    if (editingContact) {
      const updatedContacts = contacts.map((contact) =>
        contact.id === editingContact.id
          ? {
              ...contact,
              ...contactData,
              updatedAt: new Date().toISOString(),
            }
          : contact
      );
      setContacts(updatedContacts);
      setEditingContact(null);
      setShowForm(false);
    }
  };

  const handleDeleteContact = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus kontak ini?")) {
      const updatedContacts = contacts.filter((contact) => contact.id !== id);
      setContacts(updatedContacts);
      localStorage.setItem("contacts", JSON.stringify(updatedContacts));
    }
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingContact(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
            📱 Phone Tracker
          </h1>
          <p className="text-gray-600 text-lg">
            Lacak dan kelola nomor telepon Anda dengan mudah
          </p>
        </header>

        <div className="mb-8">
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            {showForm ? "❌ Tutup Form" : "➕ Tambah Kontak Baru"}
          </button>
        </div>

        {showForm && (
          <div className="mb-8 animate-fadeIn">
            <ContactForm
              onSubmit={editingContact ? handleUpdateContact : handleAddContact}
              onCancel={handleCancelForm}
              initialData={editingContact || undefined}
              isEditing={!!editingContact}
            />
          </div>
        )}

        <div className="mb-8">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-md p-4 inline-block">
            <p className="text-gray-700">
              <span className="font-semibold text-blue-600">{filteredContacts.length}</span>{" "}
              {searchQuery ? "kontak ditemukan" : "total kontak"}
            </p>
          </div>
        </div>

        <ContactList
          contacts={filteredContacts}
          onEdit={handleEditContact}
          onDelete={handleDeleteContact}
        />

        {filteredContacts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-500 text-xl">
              {searchQuery
                ? "Tidak ada kontak yang cocok dengan pencarian"
                : "Belum ada kontak. Tambahkan kontak pertama Anda!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
