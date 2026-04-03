export default function Pagination({ className = "" }) {
    return (
      <div className={`flex justify-between items-center mt-4 text-sm text-gray-500 ${className}`}>
        
        <div>6 rows</div>
  
        <div className="flex items-center gap-2">
          <span>Rows per page</span>
          <select className="border px-2 py-1 rounded">
            <option>10</option>
          </select>
        </div>
  
        <div className="flex items-center gap-3">
          <span>page 1 of 1</span>
  
          <div className="flex gap-1">
            <button className="border px-2 rounded">«</button>
            <button className="border px-2 rounded">‹</button>
            <button className="border px-2 rounded">›</button>
            <button className="border px-2 rounded">»</button>
          </div>
        </div>
  
      </div>
    );
  }