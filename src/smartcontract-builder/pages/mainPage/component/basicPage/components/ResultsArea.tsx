
import useContract from "smartcontract-builder/hooks/contract";
import { useState, useEffect } from "react";

const ResultsArea = () => {
  const { results } = useContract();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const ResultBox = ({ delay, result }: { delay: number, result: any }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => {
        setVisible(true);
      }, delay);

      return () => clearTimeout(timer);
    }, [delay]);

    return (
      <div
        className={`glass p-5 rounded-xl transition-all duration-500 ${visible ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"
          }`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="w-24 bg-secondary rounded font-black">{result.name}</div>
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-purple-500"></div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="bg-secondary rounded w-full font-black"></div>
          <div className="min-h-3 bg-secondary rounded w-full">{result.content}</div>
          <div className="bg-secondary rounded w-4/5"></div>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <div className="w-20 h-6 bg-purple-100 rounded"></div>
          <div className="w-12 h-6 bg-purple-100 rounded"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col p-6">
      {loading ? (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-sm text-muted-foreground">Loading results...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 h-full">
          {
            results.map((result, index) => (
              <ResultBox key={index} delay={index * 100} result={result} />
            ))
          }
        </div>
      )}
    </div>
  );
};

export default ResultsArea;
