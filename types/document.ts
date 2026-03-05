export type DocumentStatus = "pendente" | "assinado";

export interface Document {
  id: string;
  titulo: string;
  descricao: string;
  status: DocumentStatus;
  createdAt: string;
}
