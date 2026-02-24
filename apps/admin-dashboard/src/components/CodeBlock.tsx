'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

interface CodeBlockProps {
  code: string
  language?: string
  className?: string
}

export function CodeBlock({ code, language = 'json', className = '' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Fehler beim Kopieren:', error)
    }
  }

  return (
    <div className={`relative group ${className}`}>
      <button
        onClick={copyToClipboard}
        className="absolute top-3 right-3 p-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
        title="Kopieren"
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-400" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
      <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
        <pre className="m-0">{code}</pre>
      </div>
      {language && (
        <div className="absolute top-2 left-3 px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded">
          {language}
        </div>
      )}
    </div>
  )
}
