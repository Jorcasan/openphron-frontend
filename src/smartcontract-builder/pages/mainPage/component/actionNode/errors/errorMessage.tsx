import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Code, ChevronDown, ChevronUp } from 'lucide-react';
import './errorMessage.scss';
import AnsiToHtml from "ansi-to-html";
import { Button } from 'components/ui/button';
import LoadingButton from 'smartcontract-builder/components/buttons';
import { cleanErrorMessage } from 'smartcontract-builder/utils/deploy';

interface ErrorMessageProps {
    errors: {
        form: 'compile' | 'test';
        message: string;
    };
    handleModify: any;
    isModify: boolean;
}

const ErrorMessage = ({ errors, handleModify, isModify = false }: ErrorMessageProps) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const isCompileError = errors?.form === 'compile';
    const hasError = isCompileError ? errors.message : errors?.message?.includes('FAIL');
    const ansiToHtml = new AnsiToHtml();



    const toggleDetails = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className={`error-message ${hasError ? 'error' : 'success'}`}>
            <div className="message-content">
                <div className="status-icon">
                    {isCompileError ? (
                        <Code className={hasError ? 'error' : 'success'} />
                    ) : hasError ? (
                        <AlertTriangle className="error" />
                    ) : (
                        <CheckCircle className="success" />
                    )}
                </div>
                <div className="message-text">
                    <h4>{isCompileError ? 'Compilation' : 'Test'} {hasError ? 'Failed' : 'Passed'}</h4>

                    <div
                        className="details-toggle"
                        onClick={toggleDetails}
                        role="button"
                        tabIndex={0}
                        onKeyPress={(e) => e.key === 'Enter' && toggleDetails()}
                    >
                        <p>{hasError ? 'Click to see details' : 'All checks passed successfully'}</p>
                        {hasError && (
                            <span className="toggle-icon">
                                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </span>
                        )}
                    </div>
                    {isExpanded && (
                        <div
                            className="error-details"
                            dangerouslySetInnerHTML={{
                                __html: ansiToHtml.toHtml(cleanErrorMessage(errors))
                            }}
                        />
                    )}
                </div>
            </div>
            {hasError && <LoadingButton onClick={handleModify} disabled={isModify} className="modify" >Modify</LoadingButton>}
        </div>
    );
};

export default ErrorMessage;
