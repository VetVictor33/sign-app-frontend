"use client";

import { useState } from "react";
import { toast } from "sonner";
import { createDocument } from "@/services/api";

export function DocumentForm({ onCreated }: { onCreated: () => void }) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      await createDocument({ titulo, descricao });

      toast.success("Documento criado com sucesso!");

      setTitulo("");
      setDescricao("");
      onCreated();
    } catch (error: any) {
      toast.error(error.message || "Erro ao criar documento");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4">Criar Documento</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />

        <textarea
          className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-(--color-primary) resize-none"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          rows={4}
          maxLength={256}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary disabled:opacity-50"
        >
          {loading ? "Criando..." : "Criar Documento"}
        </button>
      </form>
    </div>
  );
}
