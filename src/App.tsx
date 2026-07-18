import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import AgentChatFAB from './components/AgentChatFAB';

// Global typings for the IBM Watson Orchestrate Embed
declare global {
  interface Window {
    wxOConfiguration?: {
      orchestrationID: string;
      hostURL: string;
      rootElementID: string;
      deploymentPlatform: string;
      crn: string;
      chatOptions: {
        agentId: string;
        agentEnvironmentId: string;
      };
    };
    wxoLoader?: {
      init: () => void;
    };
  }
}

export const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    // 1. Configure the Orchestrate widget credentials
    window.wxOConfiguration = {
      orchestrationID: "2698fade3f2640c7b6a9a92db3dff9c6_3a060bb1-721a-4a65-ae51-76f505a9d298",
      hostURL: "https://eu-gb.watson-orchestrate.cloud.ibm.com",
      rootElementID: "root",
      deploymentPlatform: "ibmcloud",
      crn: "crn:v1:bluemix:public:watsonx-orchestrate:eu-gb:a/2698fade3f2640c7b6a9a92db3dff9c6:3a060bb1-721a-4a65-ae51-76f505a9d298::",
      chatOptions: {
        agentId: "1163899e-07a1-4a18-9d1b-05c20f83c7e1",
        agentEnvironmentId: "61b3a471-0152-41e9-b643-1cb2575369be",
      }
    };

    // 2. Load the external Orchestrate script exactly as requested
    const timeoutId = setTimeout(() => {
      const script = document.createElement('script');
      script.src = `${window.wxOConfiguration?.hostURL}/wxochat/wxoLoader.js?embed=true`;
      
      const handleScriptLoad = () => {
        if (window.wxoLoader) {
          try {
            window.wxoLoader.init();
          } catch (err) {
            console.error("Failed to initialize Watson Orchestrate Chat Widget", err);
          }
        }
      };

      script.addEventListener('load', handleScriptLoad);
      document.head.appendChild(script);
      
      // Cleanup for this specific script isn't strictly necessary for a singleton widget, 
      // but we store it on the window or similar if we wanted to remove it.
    }, 0);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleToggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  return (
    <div className="w-full min-h-screen bg-stone-50 overflow-x-hidden relative">
      {/* Main Landing content */}
      <Hero onStartProfile={handleOpenChat} />
      
      {/* Floating Chat Interface */}
      <AgentChatFAB isOpen={isChatOpen} onToggle={handleToggleChat} />
    </div>
  );
};

export default App;
