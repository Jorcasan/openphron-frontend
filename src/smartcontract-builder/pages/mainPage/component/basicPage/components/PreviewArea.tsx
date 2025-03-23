
import { useState, useEffect } from "react";

const PreviewArea = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-full flex flex-col">
      {loading ? (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-sm text-muted-foreground">Loading preview...</p>
        </div>
      ) : (
        <div className="h-full flex items-center justify-center p-10">
          <div className="glass p-8 rounded-xl w-full max-w-2xl transform transition-all duration-500 animate-scale-in">
            <div className="w-full h-10 bg-secondary rounded-lg mb-4"></div>
            <div className="flex space-x-4 mb-6">
              <div className="w-20 h-20 bg-purple-100 rounded-lg flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-purple-500"></div>
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-secondary rounded w-3/4"></div>
                <div className="h-4 bg-secondary rounded w-1/2"></div>
                <div className="h-4 bg-secondary rounded w-5/6"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-3 bg-secondary rounded w-full"></div>
              <div className="h-3 bg-secondary rounded w-full"></div>
              <div className="h-3 bg-secondary rounded w-4/5"></div>
              <div className="h-3 bg-secondary rounded w-full"></div>
              <div className="h-3 bg-secondary rounded w-3/5"></div>
            </div>
            <div className="mt-6 pt-6 border-t border-border flex justify-end">
              <div className="w-32 h-9 bg-purple-500 rounded-lg"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PreviewArea;
