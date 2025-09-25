import React, { use } from 'react'
import { useState } from 'react'
import { askAi } from './lib/ai.js'

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [isLoading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    e.preventDefault();
    setPrompt(e.target.value);
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const response = await askAi(prompt);
    setResponse(response);
    setPrompt('');
    setLoading(false);
  };



return (
  <div className="flex items-center justify-center h-screen">
    <div className="text-center p-4 space-y-6">
      
      
      <input 
        value={prompt}
        onChange={handleInputChange}
        placeholder="Enter your prompt here"
        className="bg-[#FFF0DD] border-2 border-[#E2A16F] rounded-lg p-4 w-96 text-lg focus:outline-none focus:ring-2 focus:ring-[#E2A16F]"
      />

    
      <button 
        onClick={handleSubmit} 
        className="bg-[#E2A16F] rounded-2xl p-4 w-96 text-xl transition duration-300 ease-in-out transform hover:bg-[#D28550] hover:scale-105 focus:ring-4 focus:ring-[#E2A16F] focus:ring-opacity-50"
      >
        {isLoading ? "Generating..." : "Submit"}
      </button>

    
      {response && (
        <div className="bg-[#E2A16F] text-white p-3 rounded-lg shadow-md">
          <p className="text-xl text-[#3C467B] font-semibold">{response}</p>
        </div>
      )}
    </div>
  </div>
);
}