export default function Card() {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 h-[150px] flex flex-col justify-between hover:shadow-sm transition">
        
        {/* Top */}
        <div className="flex justify-between items-start">
          <h2 className="text-[14px] font-medium text-gray-900">Test</h2>
          <span className="text-gray-400 text-sm cursor-pointer">⋮</span>
        </div>
  
        {/* Description */}
        <p className="text-[12px] text-gray-500 leading-[16px] mt-1 line-clamp-2">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
  
        {/* Footer */}
        <p className="text-[11px] text-gray-400">
          Created On: 14/07/2025
        </p>
      </div>
    );
  }