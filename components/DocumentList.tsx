"use client";

import { toast } from "sonner";
import { updateStatus } from "@/services/api";
import type { Document } from "@/types/document";

export function DocumentList({
  documents,
  onUpdated,
}: {
  documents: Document[];
  onUpdated: () => void;
}) {
  async function handleChangeStatus(id: string) {
    try {
      await updateStatus(id, "assinado");

      toast.success("Documento assinado!");

      onUpdated();
    } catch (error: any) {
      toast.error(error.message || "Erro ao atualizar status");
    }
  }

  if (!documents.length) {
    return (
      <div className="card text-center text-sm text-gray-500">
        Nenhum documento cadastrado.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Documentos</h2>

      {documents.map((doc) => (
        <div key={doc.id} className="card flex justify-between items-center">
          <div>
            <p className="font-semibold">{doc.titulo}</p>
            <p className="text-sm text-gray-600 whitespace-pre-wrap wrap-break-word">
              {doc.descricao}
            </p>

            <span
              className={`text-xs font-medium mt-2 inline-block ${
                doc.status === "assinado" ? "text-green-600" : "text-yellow-600"
              }`}
            >
              {doc.status}
            </span>
          </div>

          {doc.status === "pendente" && (
            <button
              onClick={() => handleChangeStatus(doc.id)}
              className="btn btn-outline"
            >
              Assinar
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
