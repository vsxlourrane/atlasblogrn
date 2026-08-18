export default function BlogLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-20 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-creme rounded-2xl overflow-hidden shadow-sm animate-pulse">
          <div className="h-56 bg-[#EAE3D5] w-full"></div>
          <div className="p-6 space-y-3">
            <div className="h-4 bg-[#EAE3D5] rounded w-1/4"></div>
            <div className="h-6 bg-[#EAE3D5] rounded w-3/4"></div>
            <div className="h-4 bg-[#EAE3D5] rounded w-full"></div>
            <div className="h-4 bg-[#EAE3D5] rounded w-5/6"></div>
            <div className="pt-4 border-t border-[#D8CFC4]/60 flex justify-between">
              <div className="h-4 bg-[#EAE3D5] rounded w-1/3"></div>
              <div className="h-4 bg-[#EAE3D5] rounded w-1/4"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}