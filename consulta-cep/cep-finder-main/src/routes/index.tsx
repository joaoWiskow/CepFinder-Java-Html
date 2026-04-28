import { createFileRoute } from "@tanstack/react-router";
import { CepSearch } from "@/components/CepSearch";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Consulta de CEP — Encontre endereços rapidamente" },
      {
        name: "description",
        content:
          "Consulte qualquer CEP brasileiro e visualize logradouro, bairro, cidade, estado, DDD e mais em uma interface moderna.",
      },
      { property: "og:title", content: "Consulta de CEP" },
      {
        property: "og:description",
        content: "Busca rápida de CEPs brasileiros com dados completos de endereço.",
      },
    ],
  }),
});

function Index() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-12"
      style={{ background: "var(--gradient-bg)" }}
    >
      <CepSearch />
    </main>
  );
}
