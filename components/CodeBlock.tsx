import React, { useEffect, useRef } from 'react';

// Make sure Prism is available on the window object
declare const Prism: any;

interface CodeBlockProps {
  code: string;
  language: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current && typeof Prism !== 'undefined') {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language]);

  return (
    <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
      <code ref={codeRef} className={`language-${language} text-sm font-mono text-lime-400`}>
        {code}
      </code>
    </pre>
  );
};

export default CodeBlock;
