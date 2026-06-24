import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [text, setText] = useState("");
  const fullText = "< Anson Joice >";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length + 1) {
        clearInterval(interval);
        setTimeout(onComplete, 1000);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black text-gray-100 flex flex-col items-center justify-center">
      <div className="mb-4 text-4xl font-mono font-bold">
        {text}<span className="animate-pulse ml-1">|</span>
      </div>
      <div className="w-[200px] h-[2px] bg-gray-800 rounded relative overflow-hidden">
        <div className="h-full bg-blue-500 absolute top-0 left-0 animate-[loading_1.5s_infinite]" style={{ width: '40%' }}></div>
      </div>
    </div>
  );
}