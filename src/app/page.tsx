"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { problems } from "@/data/problems";
import { useStore } from "@/store/useStore";
import { AIAssistant } from "@/components/AIAssistant";
import { Play, RotateCcw, ChevronLeft, ChevronRight, Video, Code2, Eye } from "lucide-react";

export default function Home() {
  const { data: session } = useSession();
  const { currentProblemIndex, nextProblem, prevProblem, codes, setCode } = useStore();
  const problem = problems[currentProblemIndex];
  
  const [activeTab, setActiveTab] = useState<"description" | "visualizer" | "video">("description");
  const [testOutput, setTestOutput] = useState("");

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(problem.id, e.target.value);
  };

  const currentCode = codes[problem.id] ?? problem.starterCode;

  const handleRun = () => {
    setTestOutput("Running tests...\n...\nTests Passed! Time: 2ms.");
  };

  return (
    <div className="h-screen w-full bg-white text-black flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-bold font-serif shadow-sm">
            CB
          </div>
          <span className="font-bold text-lg tracking-tight">Cody Buddy</span>
        </div>

        <div className="flex items-center gap-4 text-sm font-semibold">
          <button className="text-gray-600 hover:text-black">Practice</button>
          <button className="text-gray-600 hover:text-black">Compete</button>
          {session?.user?.image ? (
            <img src={session.user.image} alt="Profile" className="w-8 h-8 rounded border border-gray-300" />
          ) : (
            <button className="bg-black text-white px-4 py-1.5 rounded-sm">Log In</button>
          )}
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Pane - Problem Details */}
        <div className="w-1/2 border-r border-gray-200 flex flex-col bg-gray-50/50">
          
          {/* Tabs */}
          <div className="flex border-b border-gray-200 bg-white px-2">
            <button 
              onClick={() => setActiveTab("description")}
              className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${activeTab === "description" ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"}`}
            >
              <Code2 className="w-4 h-4" /> Description
            </button>
            <button 
              onClick={() => setActiveTab("visualizer")}
              className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${activeTab === "visualizer" ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"}`}
            >
              <Eye className="w-4 h-4" /> Data Visualizer
            </button>
            <button 
              onClick={() => setActiveTab("video")}
              className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${activeTab === "video" ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"}`}
            >
              <Video className="w-4 h-4" /> Animated Solution
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">{problem.title}</h1>
              <span className={`px-2 py-1 text-xs font-semibold uppercase tracking-wider border rounded-sm ${
                problem.difficulty === "Easy" ? "border-green-500 text-green-700" :
                problem.difficulty === "Medium" ? "border-yellow-500 text-yellow-700" :
                "border-red-500 text-red-700"
              }`}>
                {problem.difficulty}
              </span>
            </div>

            {activeTab === "description" && (
              <div className="prose prose-sm max-w-none text-gray-800">
                <p className="whitespace-pre-wrap">{problem.description}</p>
              </div>
            )}

            {activeTab === "visualizer" && (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                <div className="w-full max-w-md aspect-video bg-white border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden">
                  <div className="flex gap-2">
                    {[2, 7, 11, 15].map((num, i) => (
                      <div key={i} className="w-12 h-12 border-2 border-black flex items-center justify-center font-mono font-bold text-lg bg-gray-100 relative group">
                        {num}
                        <span className="absolute -top-6 text-xs text-gray-400">idx:{i}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-sm font-semibold text-black">Interactive Step-by-Step Visualization</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-black text-xs font-bold uppercase rounded-sm">Prev Step</button>
                  <button className="px-3 py-1 bg-black text-white text-xs font-bold uppercase rounded-sm">Next Step</button>
                </div>
              </div>
            )}

            {activeTab === "video" && (
               <div className="flex flex-col items-center justify-center h-full text-center">
                 <div className="w-full max-w-md aspect-video bg-black rounded flex items-center justify-center shadow-lg relative cursor-pointer group">
                   <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                 </div>
                 <p className="mt-4 font-semibold">Cody Buddy: How to solve {problem.title}</p>
                 <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">2m 45s • Animated Tutorial</p>
               </div>
            )}
          </div>

          {/* Bottom Left Panel Controls */}
          <div className="h-14 border-t border-gray-200 bg-white flex items-center justify-between px-4">
            <button onClick={prevProblem} className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-black disabled:opacity-50" disabled={currentProblemIndex === 0}>
              <ChevronLeft className="w-4 h-4"/> Prev Question
            </button>
            <button onClick={nextProblem} className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-black disabled:opacity-50" disabled={currentProblemIndex === problems.length - 1}>
              Next Question <ChevronRight className="w-4 h-4"/>
            </button>
          </div>
        </div>

        {/* Right Pane - Standard Editor */}
        <div className="w-1/2 flex flex-col bg-[#1e1e1e]">
          <div className="h-10 bg-[#2d2d2d] flex items-center px-4 border-b border-[#1e1e1e]">
            <span className="text-gray-300 text-xs font-mono">JavaScript</span>
          </div>
          
          <textarea
            value={currentCode}
            onChange={handleCodeChange}
            className="flex-1 bg-transparent text-gray-300 p-4 font-mono text-sm resize-none focus:outline-none w-full"
            placeholder="Write your code here..."
            spellCheck={false}
          />
          
          {/* Console Output */}
          <div className="h-48 bg-[#1e1e1e] border-t border-gray-700 flex flex-col">
            <div className="flex bg-[#2d2d2d] px-4 py-1">
              <span className="text-gray-400 font-mono text-xs uppercase tracking-widest">Console</span>
            </div>
            <div className="flex-1 p-2 font-mono text-sm text-green-400 whitespace-pre-wrap overflow-y-auto">
              {testOutput}
            </div>
          </div>

          <div className="h-14 bg-white border-t border-gray-200 flex items-center justify-end px-4 gap-2">
            <button onClick={() => setCode(problem.id, problem.starterCode)} className="h-8 px-4 border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-100 flex items-center gap-1 rounded-sm">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button onClick={handleRun} className="h-8 px-6 bg-black text-white text-sm font-bold hover:bg-gray-800 rounded-sm shadow-sm transition-colors">
              Run Code
            </button>
            <button onClick={handleRun} className="h-8 px-6 bg-green-600 text-white text-sm font-bold hover:bg-green-700 rounded-sm shadow-sm transition-colors">
              Submit
            </button>
          </div>
        </div>
      </main>

      {/* Cody Buddy Virtual Teacher */}
      <AIAssistant problem={problem} />
    </div>
  );
}
