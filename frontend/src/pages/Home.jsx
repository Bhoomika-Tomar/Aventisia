import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import Drawer from "../components/Drawer";
import Pagination from "../components/Pagination";

export default function Home() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Navbar />

            <div className="flex">
                <Sidebar />

                <div className="flex-1 p-5 bg-[#f9fafb] h-[calc(100vh-56px)] flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-xl font-semibold">Knowledge Base</h1>

                        <div className="flex gap-2">
                            <input
                                placeholder="Search..."
                                className="border px-3 py-2 rounded"
                            />
                            <button
                                onClick={() => setOpen(true)}
                                className="bg-primary text-white px-4 py-2 rounded"
                            >
                                + Create New
                            </button>
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-4 gap-4 flex-grow">
                        {[...Array(8)].map((_, i) => (
                            <Card key={i} />
                        ))}
                    </div>

                    {/* Pagination at bottom */}
                    <Pagination />

                    {/* Drawer */}
                    <Drawer open={open} setOpen={setOpen} />
                </div>
            </div>
        </div>
    );
}