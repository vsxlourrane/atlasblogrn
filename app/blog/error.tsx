'use client'; 

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="bg-areia min-h-screen flex items-center justify-center text-expresso">
        <div className="max-w-md text-center p-8 bg-creme rounded-2xl shadow-lg">
          <h2 className="font-serif text-3xl font-bold mb-2">Ops! Algo deu errado.</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Não foi possível carregar esta página. Tente novamente.
          </p>
          <button
            onClick={reset}
            className="bg-expresso text-areia px-6 py-2 rounded-full text-sm font-medium hover:bg-ouro hover:text-expresso transition-colors"
          >
            Tentar novamente
          </button>
        </div>
      </body>
    </html>
  );
}