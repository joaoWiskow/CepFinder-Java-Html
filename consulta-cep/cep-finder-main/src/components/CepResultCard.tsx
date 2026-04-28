import { MapPin, Building2, Hash, Phone, Globe2 } from "lucide-react";

export interface CepData {
  cep?: string;
  logradouro?: string;
  complemento?: string;
  unidade?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  estado?: string;
  regiao?: string;
  ibge?: string;
  gia?: string;
  ddd?: string;
  siafi?: string;
}

interface Props {
  data: CepData;
}

function Field({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
        {label}
      </span>
      <span className="text-sm text-foreground font-medium">{value}</span>
    </div>
  );
}

export function CepResultCard({ data }: Props) {
  return (
    <div
      className="w-full rounded-2xl bg-card p-7 animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="flex items-start justify-between mb-6 pb-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}
          >
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {data.logradouro || "Endereço"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {data.localidade}
              {data.uf ? ` — ${data.uf}` : ""}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          {data.cep}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
        <Field label="Logradouro" value={data.logradouro} />
        <Field label="Bairro" value={data.bairro} />
        <Field label="Complemento" value={data.complemento} />
        <Field label="Unidade" value={data.unidade} />
        <Field label="Cidade" value={data.localidade} />
        <Field label="Estado" value={data.estado || data.uf} />
      </div>

      <div className="mt-6 pt-5 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.ddd && (
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">DDD</p>
              <p className="text-sm font-semibold">{data.ddd}</p>
            </div>
          </div>
        )}
        {data.regiao && (
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Região</p>
              <p className="text-sm font-semibold">{data.regiao}</p>
            </div>
          </div>
        )}
        {data.ibge && (
          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">IBGE</p>
              <p className="text-sm font-semibold">{data.ibge}</p>
            </div>
          </div>
        )}
        {data.siafi && (
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">SIAFI</p>
              <p className="text-sm font-semibold">{data.siafi}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
