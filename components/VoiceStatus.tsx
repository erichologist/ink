/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import { Mic, MicOff, Activity, Loader2, Keyboard, Send, X } from 'lucide-react';
import { LiveState } from '../types';

interface VoiceStatusProps {
  liveState: LiveState;
  toggleLive: () => void;
  onSendText?: (text: string) => void;
  onTypingStart?: () => void;
}

const VoiceStatus: React.FC<VoiceStatusProps> = ({ liveState, toggleLive, onSendText, onTypingStart }) => {
  const [isTypingMode, setIsTypingMode] = useState(false);
  const [textInput, setTextInput] = useState('');

  const handleSend = () => {
    if (textInput.trim() && onSendText) {
      onSendText(textInput);
      setTextInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  const startTyping = () => {
    setIsTypingMode(true);
    if (onTypingStart) onTypingStart();
  };

  return (
    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none">
      {!isTypingMode ? (
        <div className="flex gap-2">
          <button 
            onClick={toggleLive}
            className={`pointer-events-auto rounded-full h-12 px-6 transition-all duration-300 shadow-lg mb-4 flex items-center justify-center gap-2 border ${
              liveState.isConnected 
                ? liveState.isSpeaking 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-blue-500/50 scale-105'
                    : 'bg-green-600 border-green-500 text-white shadow-green-500/50' 
                : 'bg-gray-900/90 border-gray-700/50 text-gray-200 hover:bg-gray-800'
            } backdrop-blur-md`}
          >
            {liveState.isConnected ? (
               liveState.isSpeaking ? <Activity size={18} className="animate-pulse" /> : <Mic size={18} />
            ) : (
               <MicOff size={18} />
            )}
            
            <span className="text-xs font-bold uppercase tracking-wider min-w-[60px] text-center">
              {liveState.isConnected 
                ? (liveState.isSpeaking ? 'Speaking' : 'Listening') 
                : 'Start AI'}
            </span>
          </button>
          
          <button 
            onClick={startTyping}
            className="pointer-events-auto rounded-full h-12 w-12 flex items-center justify-center bg-gray-900/90 border border-gray-700/50 text-gray-200 hover:bg-gray-800 shadow-lg backdrop-blur-md transition-all"
            title="Type Instructions"
          >
            <Keyboard size={18} />
          </button>
        </div>
      ) : (
        <div className="pointer-events-auto flex items-center bg-gray-900/90 backdrop-blur-md border border-gray-700/50 rounded-full h-12 px-2 shadow-lg mb-4 w-[300px]">
          <input
            type="text"
            className="flex-1 bg-transparent border-none text-white text-sm outline-none px-4 placeholder-gray-400"
            placeholder="Type instructions..."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button 
            onClick={handleSend}
            className="text-blue-400 hover:text-blue-300 p-2"
          >
            <Send size={18} />
          </button>
          <button 
            onClick={() => setIsTypingMode(false)}
            className="text-gray-400 hover:text-gray-200 p-2"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {liveState.error && (
        <div className="bg-red-500/90 backdrop-blur text-white px-4 py-2 rounded-lg text-xs font-bold animate-in fade-in slide-in-from-top-2">
          {liveState.error}
        </div>
      )}
    </div>
  );
};

export default VoiceStatus;