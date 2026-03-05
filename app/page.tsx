"use client";

import { useEffect, useState } from "react";
import { getDocuments } from "@/services/api";
import { DocumentForm } from "@/components/DocumentForm";
import { DocumentList } from "@/components/DocumentList";
import type { Document } from "@/types/document";

export default function Home() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadDocuments() {
    setLoading(true);
    const data = await getDocuments();
    setDocuments(data);
    setLoading(false);
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  return (
    <main className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-8">
      <DocumentForm onCreated={loadDocuments} />

      {loading ? (
        <p className="text-sm text-gray-500">Carregando documentos...</p>
      ) : (
        <DocumentList documents={documents} onUpdated={loadDocuments} />
      )}
    </main>
  );
}
