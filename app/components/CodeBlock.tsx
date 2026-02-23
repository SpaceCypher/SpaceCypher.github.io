'use client';

import { useEffect, useRef, useState } from 'react';

interface CodeBlockProps {
    code: string;
    language?: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback: select text
        }
    };

    const hasHeader = !!language;

    return (
        <div className={`code-block-wrapper${hasHeader ? '' : ' no-header'}`}>
            {hasHeader && (
                <div className="code-block-header">
                    <span className="code-language">{language}</span>
                    <button
                        className={`copy-btn${copied ? ' copied' : ''}`}
                        onClick={handleCopy}
                        aria-label="Copy code"
                    >
                        {copied ? 'copied' : 'copy'}
                    </button>
                </div>
            )}
            {!hasHeader && (
                <div className="code-block-header">
                    <span className="code-language">output</span>
                    <button
                        className={`copy-btn${copied ? ' copied' : ''}`}
                        onClick={handleCopy}
                        aria-label="Copy code"
                    >
                        {copied ? 'copied' : 'copy'}
                    </button>
                </div>
            )}
            <pre>
                <code>{code}</code>
            </pre>
        </div>
    );
}
