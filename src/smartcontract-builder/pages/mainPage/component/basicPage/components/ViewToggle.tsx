
import { MouseEventHandler } from "react";
import { cn } from "../lib/utils";
import { LayoutTemplate, Rows3 } from "lucide-react";

// Define the enum here to match the one in Index.tsx
enum View {
  PREVIEW = "preview",
  RESULTS = "results",
}

interface ViewToggleProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const ViewToggle = ({ currentView, setCurrentView }: ViewToggleProps) => {
  const handleToggle: MouseEventHandler<HTMLButtonElement> = (e) => {
    const view = e.currentTarget.value as View;
    setCurrentView(view);
  };

  return (
    <div className="flex items-center border border-border rounded-lg p-1 glass">
      <button
        value={View.PREVIEW}
        onClick={handleToggle}
        className={cn(
          "flex items-center justify-center px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
          currentView === View.PREVIEW
            ? "bg-primary text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
        )}
      >
        <LayoutTemplate className="w-4 h-4 mr-2" />
        Preview
      </button>
      <button
        value={View.RESULTS}
        onClick={handleToggle}
        className={cn(
          "flex items-center justify-center px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
          currentView === View.RESULTS
            ? "bg-primary text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
        )}
      >
        <Rows3 className="w-4 h-4 mr-2" />
        Results
      </button>
    </div>
  );
};

export default ViewToggle;
