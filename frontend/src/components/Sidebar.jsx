import {
    Bot,
    Brain,
    Library,
    Upload,
    Cpu,
    List,
    Zap,
    Briefcase,
    Play,
    Shield,
    Database,
    Key,
    Building,
    Link
  } from "lucide-react";
  
  export default function Sidebar() {
    return (
      <div className="w-64 bg-gray-100 h-[calc(100vh-56px)] p-4 text-sm">
  
        <p className="text-gray-400 mb-2">MY PROJECTS</p>
        <ul className="space-y-3 mb-4">
          <li className="flex items-center gap-2"><Bot size={16}/> Agents</li>
          <li className="flex items-center gap-2"><Brain size={16}/> AI Models</li>
          <li className="flex items-center gap-2"><Library size={16}/> Library</li>
        </ul>
  
        <p className="text-gray-400 mb-2">ORCHESTRATOR</p>
        <ul className="space-y-3 mb-4">
          <li className="flex items-center gap-2"><Upload size={16}/> Published</li>
          <li className="flex items-center gap-2"><Cpu size={16}/> Machines</li>
          <li className="flex items-center gap-2"><List size={16}/> Queues</li>
          <li className="flex items-center gap-2"><Zap size={16}/> Triggers</li>
          <li className="flex items-center gap-2"><Briefcase size={16}/> Jobs</li>
          <li className="flex items-center gap-2"><Play size={16}/> Executions</li>
          <li className="flex items-center gap-2"><Shield size={16}/> Vault</li>
        </ul>
  
        <div className="flex items-center gap-2 bg-indigo-100 text-indigo-600 p-2 rounded">
          <Database size={16}/>
          Knowledge Base
        </div>
  
        <ul className="mt-4 space-y-3">
          <li className="flex items-center gap-2"><Key size={16}/> Key Store</li>
        </ul>
  
        <p className="text-gray-400 mt-4">ADMIN</p>
        <ul className="space-y-3">
          <li className="flex items-center gap-2"><Building size={16}/> Tenant</li>
          <li className="flex items-center gap-2"><Link size={16}/> Integrations</li>
        </ul>
      </div>
    );
  }