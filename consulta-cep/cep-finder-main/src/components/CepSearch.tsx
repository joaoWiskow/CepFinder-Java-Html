import { useState, type FormEvent } from "react";
import { Search, Loader2, AlertCircle, MapPin } from "lucide-react";
import { CepResultCard, type CepData } from "./CepResultCard";

const API_URL = "/api/v1";

function formatCep(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length > 5) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return digits;
}

export function CepSearch() {
  const [cep, setCep] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<CepData | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const digits = cep.replace(/\D/g, "");

    if (digits.length !== 8) {
      setError("Informe um CEP válido com 8 dígitos.");
      setData(null);
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(`${API_URL}/${digits}`);
      if (!res.ok) {
        if (res.status === 404) throw new Error("CEP não encontrado.");
        throw new Error(`Erro na consulta (${res.status}).`);
      }
      const json: CepData = await res.json();
      if (!json || (!json.cep && !json.logradouro && !json.localidade)) {
        throw new Error("CEP não encontrado.");
      }
      setData(json);
    } catch (err) {
      const message =
        err instanceof TypeError
          ? "Não foi possível conectar à API. Verifique se o servidor está rodando em localhost:8080."
          : err instanceof Error
            ? err.message
            : "Erro inesperado.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  
