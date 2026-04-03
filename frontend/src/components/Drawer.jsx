import { X } from "lucide-react";

export default function Drawer({ open, setOpen }) {
    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/30 transition ${open ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-[420px] bg-white shadow-xl transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"
                    } flex flex-col`}
            >
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b">
                    <div>
                        <h2 className="text-[16px] font-semibold text-gray-900">
                            Create New Knowledge Base
                        </h2>
                        <p className="text-[12px] text-gray-500 mt-1">
                            Best for quick answers from documents, websites and text files.
                        </p>
                    </div>

                    <X
                        size={18}
                        className="cursor-pointer text-gray-400 hover:text-gray-600"
                        onClick={() => setOpen(false)}
                    />
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">

                    {/* Name */}
                    <div>
                        <label className="text-[12px] text-gray-600 font-medium">
                            Name (Cannot be edited later)*
                        </label>
                        <input
                            placeholder="Name"
                            className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-md text-sm outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="text-[12px] text-gray-600 font-medium">
                            Description
                        </label>
                        <textarea
                            placeholder="Description"
                            rows={3}
                            className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-md text-sm outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>

                    {/* Vector Store */}
                    <div>
                        <label className="text-[12px] text-gray-600 font-medium">
                            Vector Store*
                        </label>
                        <select className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-md text-sm">
                            <option>Qdrant</option>
                        </select>
                    </div>

                    {/* Embedding Model */}
                    <div>
                        <label className="text-[12px] text-gray-600 font-medium">
                            LLM Embedding Model*
                        </label>
                        <select className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-md text-sm">
                            <option>text-embedding-ada-002</option>
                        </select>
                    </div>

                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t flex justify-end">
                    <button className="bg-primary text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-indigo-600 transition">
                        Create
                    </button>
                </div>
            </div>
        </>
    );
}