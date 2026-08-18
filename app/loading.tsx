export default function Loading() {
  return (
    <div className="min-h-screen bg-areia flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-bronze border-t-ouro rounded-full animate-spin"></div>
        <p className="text-sm text-expresso/60 font-serif">Carregando Atlas RN...</p>
      </div>
    </div>
  );
}