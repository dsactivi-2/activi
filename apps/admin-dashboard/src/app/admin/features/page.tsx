'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, MessageSquare, Star, AlertCircle, Lightbulb, BookOpen, Send } from 'lucide-react'

interface Feature {
  id: string
  title: string
  description: string
  status: 'new' | 'updated' | 'stable'
  date: string
  category: string
}

interface Function {
  id: number
  name: string
  description: string
  category: string
  status: 'active' | 'beta' | 'deprecated'
}

interface Comment {
  id: string
  functionId?: number
  featureId?: string
  text: string
  author: string
  date: string
  type: 'feedback' | 'question' | 'optimization'
}

export default function FeaturesPage() {
  const [features, setFeatures] = useState<Feature[]>([])
  const [functions, setFunctions] = useState<Function[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [selectedFunction, setSelectedFunction] = useState<number | null>(null)
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null)
  const [newComment, setNewComment] = useState('')
  const [commentType, setCommentType] = useState<'feedback' | 'question' | 'optimization'>('feedback')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    setLoading(true)
    try {
      // Lade Features
      const featuresRes = await fetch('/api/admin/features')
      const featuresData = await featuresRes.json()
      setFeatures(featuresData.features || [])

      // Lade Funktionen
      const functionsRes = await fetch('/api/admin/functions')
      const functionsData = await functionsRes.json()
      setFunctions(functionsData.functions || [])

      // Lade Kommentare
      const commentsRes = await fetch('/api/admin/comments')
      const commentsData = await commentsRes.json()
      setComments(commentsData.comments || [])
    } catch (error) {
      console.error('Fehler beim Laden:', error)
    } finally {
      setLoading(false)
    }
  }

  async function submitComment() {
    if (!newComment.trim()) return

    try {
      const response = await fetch('/api/admin/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          functionId: selectedFunction,
          featureId: selectedFeature,
          text: newComment,
          type: commentType,
        }),
      })

      if (response.ok) {
        setNewComment('')
        setSelectedFunction(null)
        setSelectedFeature(null)
        loadData()
      }
    } catch (error) {
      console.error('Fehler beim Speichern:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Feature-Updates & Funktions-Bibliothek
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Neue Features, Updates und Feedback-System
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Linke Spalte: Neue Features */}
          <div className="lg:col-span-2 space-y-6">
            {/* Neue Features */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Neue Features & Updates
                </h2>
              </div>

              {loading ? (
                <div className="text-center py-8 text-gray-500">Lade...</div>
              ) : features.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  Keine Features verfügbar
                </div>
              ) : (
                <div className="space-y-4">
                  {features.map(feature => (
                    <div
                      key={feature.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        selectedFeature === feature.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedFeature(feature.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {feature.title}
                        </h3>
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            feature.status === 'new'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                              : feature.status === 'updated'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {feature.status === 'new' ? 'NEU' : feature.status === 'updated' ? 'AKTUALISIERT' : 'STABIL'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{feature.category}</span>
                        <span>•</span>
                        <span>{new Date(feature.date).toLocaleDateString('de-DE')}</span>
                      </div>
                      {selectedFeature === feature.id && (
                        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedFeature(feature.id)
                            }}
                            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                          >
                            <MessageSquare className="w-4 h-4" />
                            Kommentar hinzufügen
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Kommentare für Feature */}
            {selectedFeature && (
              <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Kommentare & Feedback
                </h3>
                <div className="space-y-3 mb-4">
                  {comments
                    .filter(c => c.featureId === selectedFeature)
                    .map(comment => (
                      <div
                        key={comment.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-3"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {comment.author}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            comment.type === 'feedback' ? 'bg-blue-100 text-blue-800' :
                            comment.type === 'question' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {comment.type === 'feedback' ? 'Feedback' :
                             comment.type === 'question' ? 'Frage' : 'Optimierung'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {comment.text}
                        </p>
                        <span className="text-xs text-gray-500 mt-1 block">
                          {new Date(comment.date).toLocaleString('de-DE')}
                        </span>
                      </div>
                    ))}
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex gap-2 mb-2">
                    <button
                      onClick={() => setCommentType('feedback')}
                      className={`px-3 py-1 text-xs rounded ${
                        commentType === 'feedback'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Feedback
                    </button>
                    <button
                      onClick={() => setCommentType('question')}
                      className={`px-3 py-1 text-xs rounded ${
                        commentType === 'question'
                          ? 'bg-yellow-600 text-white'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Frage
                    </button>
                    <button
                      onClick={() => setCommentType('optimization')}
                      className={`px-3 py-1 text-xs rounded ${
                        commentType === 'optimization'
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Optimierung
                    </button>
                  </div>
                  <textarea
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    placeholder="Dein Kommentar..."
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                    rows={3}
                  />
                  <button
                    onClick={submitComment}
                    disabled={!newComment.trim()}
                    className="mt-2 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Absenden
                  </button>
                </div>
              </section>
            )}
          </div>

          {/* Rechte Spalte: Funktions-Bibliothek */}
          <div className="space-y-6">
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-blue-500" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Funktions-Bibliothek
                </h2>
              </div>

              {loading ? (
                <div className="text-center py-8 text-gray-500">Lade...</div>
              ) : functions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  Keine Funktionen verfügbar
                </div>
              ) : (
                <div className="space-y-3">
                  {functions.map(func => (
                    <div
                      key={func.id}
                      className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                        selectedFunction === func.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedFunction(func.id)}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-gray-500">
                            #{func.id}
                          </span>
                          <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                            {func.name}
                          </h4>
                        </div>
                        <span
                          className={`text-xs px-2 py-0.5 rounded ${
                            func.status === 'active'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                              : func.status === 'beta'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {func.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                        {func.description}
                      </p>
                      <span className="text-xs text-gray-500">{func.category}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Frage-Box für Funktion */}
            {selectedFunction && (
              <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Funktion #{selectedFunction}: Feedback
                </h3>
                <div className="space-y-3 mb-4">
                  {comments
                    .filter(c => c.functionId === selectedFunction)
                    .map(comment => (
                      <div
                        key={comment.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-3"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {comment.author}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            comment.type === 'feedback' ? 'bg-blue-100 text-blue-800' :
                            comment.type === 'question' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {comment.type === 'feedback' ? 'Feedback' :
                             comment.type === 'question' ? 'Frage' : 'Optimierung'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {comment.text}
                        </p>
                        <span className="text-xs text-gray-500 mt-1 block">
                          {new Date(comment.date).toLocaleString('de-DE')}
                        </span>
                      </div>
                    ))}
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex gap-2 mb-2">
                    <button
                      onClick={() => setCommentType('feedback')}
                      className={`px-3 py-1 text-xs rounded ${
                        commentType === 'feedback'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Feedback
                    </button>
                    <button
                      onClick={() => setCommentType('question')}
                      className={`px-3 py-1 text-xs rounded ${
                        commentType === 'question'
                          ? 'bg-yellow-600 text-white'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Frage
                    </button>
                    <button
                      onClick={() => setCommentType('optimization')}
                      className={`px-3 py-1 text-xs rounded ${
                        commentType === 'optimization'
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}
                    >
                      Optimierung
                    </button>
                  </div>
                  <textarea
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    placeholder={`Kommentar zu Funktion #${selectedFunction}...`}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                    rows={3}
                  />
                  <button
                    onClick={submitComment}
                    disabled={!newComment.trim()}
                    className="mt-2 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Absenden
                  </button>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
