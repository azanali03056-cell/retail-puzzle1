'use client'

import { useState, useEffect } from 'react'
import { ExternalLink, Key, CheckCircle2, XCircle, Eye, EyeOff, Trash2 } from 'lucide-react'

interface GeminiKeyManagerProps {
    onKeyChange?: (hasKey: boolean) => void
}

const STORAGE_KEY = 'rp_gemini_key'

export function GeminiKeyManager({ onKeyChange }: GeminiKeyManagerProps) {
    const [apiKey, setApiKey] = useState('')
    const [savedKey, setSavedKey] = useState<string | null>(null)
    const [showKey, setShowKey] = useState(false)
    const [isTesting, setIsTesting] = useState(false)
    const [testResult, setTestResult] = useState<'success' | 'error' | null>(null)
    const [testMessage, setTestMessage] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSavedKey(stored)
            onKeyChange?.(true)
        }
    }, [onKeyChange])

    const maskKey = (key: string) => {
        if (key.length < 8) return key
        return key.slice(0, 6) + '••••••••••••••••' + key.slice(-4)
    }

    const handleSave = async () => {
        const trimmed = apiKey.trim()

        if (!trimmed) {
            setTestResult('error')
            setTestMessage('Please enter your Gemini API key.')
            return
        }

        // Basic format validation
        if (trimmed.length < 20) {
            setTestResult('error')
            setTestMessage('Invalid key format. Please enter a valid Gemini API key.')
            return
        }

        // Test the key first
        setIsTesting(true)
        setTestResult(null)
        setTestMessage('')

        try {
            const res = await fetch('/api/ai/test-gemini-key', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ key: trimmed }),
            })

            const data = await res.json()

            if (!res.ok || data.error) {
                setTestResult('error')
                setTestMessage(data.error || 'API key test failed. Check your key and try again.')
                setIsTesting(false)
                return
            }

            // Key is valid — save it
            setIsSaving(true)
            localStorage.setItem(STORAGE_KEY, trimmed)
            setSavedKey(trimmed)
            setApiKey('')
            setTestResult('success')
            setTestMessage('API key verified and saved successfully.')
            onKeyChange?.(true)
        } catch {
            setTestResult('error')
            setTestMessage('Could not connect to verify key. Check your internet and try again.')
        } finally {
            setIsTesting(false)
            setIsSaving(false)
        }
    }

    const handleRemove = () => {
        localStorage.removeItem(STORAGE_KEY)
        setSavedKey(null)
        setApiKey('')
        setTestResult(null)
        setTestMessage('')
        onKeyChange?.(false)
    }

    return (
        <div className="bg-[#FDFAF6] border border-[#DDD4C4] rounded-xl p-6">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#0D0B08] flex items-center justify-center flex-shrink-0">
                    <Key size={18} className="text-[#C8963A]" />
                </div>
                <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl text-[#1A1510]">
                        Google Gemini AI
                    </h3>
                    <p className="font-[family-name:var(--font-body)] text-sm text-[#9C8E80]">
                        Connect your free Gemini API key to enable AI product descriptions
                    </p>
                </div>
            </div>

            {/* Info box */}
            <div className="bg-[#EFE9DE] rounded-lg p-4 mb-5">
                <p className="font-[family-name:var(--font-body)] text-sm text-[#6B5E4E] mb-2">
                    <strong className="text-[#1A1510]">Free forever.</strong> Google Gemini API has a free tier with 1,500 requests/day — more than enough for all your product listings.
                </p>
                <div className="flex flex-col gap-1">
                    <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80]">
                        Step 1: Go to{' '}
                        <a
                            href="https://aistudio.google.com/app/apikey"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#C8963A] underline hover:text-[#DBA84A] inline-flex items-center gap-1"
                        >
                            aistudio.google.com/app/apikey
                            <ExternalLink size={11} />
                        </a>
                    </p>
                    <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80]">
                        Step 2: Sign in with Google → Click &quot;Create API Key&quot; → Copy it
                    </p>
                    <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80]">
                        Step 3: Paste it below and click Save
                    </p>
                </div>
            </div>

            {/* Saved key display */}
            {savedKey && (
                <div className="bg-[#EBF5EF] border border-[#2D7A4F]/30 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-[#2D7A4F]" />
                            <span className="font-[family-name:var(--font-body)] text-sm text-[#2D7A4F] font-semibold">
                                Gemini AI Connected
                            </span>
                        </div>
                        <button
                            onClick={handleRemove}
                            className="flex items-center gap-1 text-[#C43B3B] hover:text-[#A53030] text-xs font-[family-name:var(--font-heading)] uppercase tracking-wide transition-colors"
                        >
                            <Trash2 size={13} />
                            Remove
                        </button>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <code className="font-mono text-sm text-[#6B5E4E] flex-1">
                            {showKey ? savedKey : maskKey(savedKey)}
                        </code>
                        <button
                            onClick={() => setShowKey(!showKey)}
                            className="text-[#9C8E80] hover:text-[#6B5E4E]"
                        >
                            {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                    </div>
                </div>
            )}

            {/* Key input */}
            {!savedKey && (
                <div className="space-y-3">
                    <div className="relative">
                        <input
                            type={showKey ? 'text' : 'password'}
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Enter your Gemini API key..."
                            className="w-full h-12 bg-white border border-[#DDD4C4] rounded-lg px-4 pr-12
                         font-mono text-sm text-[#1A1510] placeholder-[#9C8E80]
                         focus:outline-none focus:border-[#C8963A] focus:ring-2 focus:ring-[#C8963A]/20
                         transition-all"
                        />
                        <button
                            onClick={() => setShowKey(!showKey)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9C8E80] hover:text-[#6B5E4E]"
                        >
                            {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={isTesting || isSaving || !apiKey.trim()}
                        className="w-full h-11 bg-[#C8963A] text-[#0D0B08] rounded-lg
                       font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-widest
                       hover:bg-[#DBA84A] disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all flex items-center justify-center gap-2"
                    >
                        {isTesting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-[#0D0B08] border-t-transparent rounded-full animate-spin" />
                                Verifying key...
                            </>
                        ) : isSaving ? (
                            <>
                                <div className="w-4 h-4 border-2 border-[#0D0B08] border-t-transparent rounded-full animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Key size={14} />
                                Save & Verify API Key
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* Test result feedback */}
            {testResult && (
                <div className={`flex items-start gap-2 mt-3 p-3 rounded-lg ${testResult === 'success'
                        ? 'bg-[#EBF5EF] border border-[#2D7A4F]/30'
                        : 'bg-[#FDEAEA] border border-[#C43B3B]/30'
                    }`}>
                    {testResult === 'success'
                        ? <CheckCircle2 size={15} className="text-[#2D7A4F] flex-shrink-0 mt-0.5" />
                        : <XCircle size={15} className="text-[#C43B3B] flex-shrink-0 mt-0.5" />
                    }
                    <p className={`font-[family-name:var(--font-body)] text-sm ${testResult === 'success' ? 'text-[#2D7A4F]' : 'text-[#C43B3B]'
                        }`}>
                        {testMessage}
                    </p>
                </div>
            )}

            {/* Security note */}
            <p className="font-[family-name:var(--font-body)] text-xs text-[#9C8E80] mt-4 leading-relaxed">
                🔒 Your API key is stored only in your browser. It is never stored on Retail Puzzle servers.
                Only you can see and use it.
            </p>
        </div>
    )
}

// Hook to get stored Gemini key
export function useGeminiKey() {
    const [key, setKey] = useState<string | null>(null)
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY)
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setKey(stored)
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsLoaded(true)
    }, [])

    const clearKey = () => {
        localStorage.removeItem(STORAGE_KEY)
        setKey(null)
    }

    return { key, isLoaded, hasKey: !!key, clearKey }
}