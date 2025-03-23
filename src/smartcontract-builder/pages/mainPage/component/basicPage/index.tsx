import { useState } from "react";

import ResultsArea from "./components/ResultsArea";
import PreviewArea from "./components/PreviewArea";
import ViewToggle from "./components/ViewToggle";
import ChatArea from "./components/ChatArea";

enum View {
    PREVIEW = "preview",
    RESULTS = "results",
}

const BasicPage = () => {
    const [currentView, setCurrentView] = useState<View>(View.PREVIEW);

    return (
        <div className="flex h-[52em] w-full overflow-hidden">
            {/* Left side - Chat */}
            <div className="w-1/2 h-full border-r-[1px] border-[rgba(67,32,141,0.14)] py-4 px-1 flex flex-col">
                <ChatArea />
            </div>

            {/* Right side - Preview/Results*/}
            <div className="w-1/2 h-full flex flex-col">
                <div className="h-16 border-b-[1px] border-[rgba(67,32,141,0.14)] p-4 flex items-center justify-between">
                    <h2 className="text-lg font-medium text-foreground">
                        {currentView === View.PREVIEW ? "Preview" : "Results"}
                    </h2>
                    <ViewToggle
                        currentView={currentView}
                        setCurrentView={setCurrentView}
                    />
                </div>

                <div className="flex-1 overflow-hidden animate-fade-in">
                    {currentView === View.PREVIEW ? (
                        <PreviewArea />
                    ) : (
                        <ResultsArea />
                    )}
                </div>
            </div>
        </div>
    );
};

export default BasicPage;