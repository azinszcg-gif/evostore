"use client";

import { Contact } from "@/types/contact";

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export default function ContactCard({
  contact,
  onEdit,
  onDelete,
}: ContactCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2"></div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              {contact.name}
            </h3>
            <p className="text-sm text-gray-500">
              Ditambahkan: {formatDate(contact.createdAt)}
            </p>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {contact.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📱</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-semibold">Telepon</p>
              <a
                href={`tel:${contact.phone}`}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                {contact.phone}
              </a>
            </div>
          </div>

          {contact.email && (
            <div className="flex items-center gap-3">
              <span className="text-2xl">📧</span>
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-semibold">Email</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-blue-600 hover:text-blue-700 text-sm break-all"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          )}

          {contact.notes && (
            <div className="flex items-start gap-3">
              <span className="text-2xl">📝</span>
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-semibold mb-1">Catatan</p>
                <p className="text-sm text-gray-700 line-clamp-3">
                  {contact.notes}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={() => onEdit(contact)}
            className="flex-1 bg-blue-50 text-blue-600 py-2 px-4 rounded-lg font-semibold hover:bg-blue-100 transition-all duration-200"
          >
            ✏️ Edit
          </button>
          <button
            onClick={() => onDelete(contact.id)}
            className="flex-1 bg-red-50 text-red-600 py-2 px-4 rounded-lg font-semibold hover:bg-red-100 transition-all duration-200"
          >
            🗑️ Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
