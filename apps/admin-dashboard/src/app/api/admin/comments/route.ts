import { NextResponse } from 'next/server'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'

interface Comment {
  id: string
  functionId?: number
  featureId?: string
  text: string
  author: string
  date: string
  type: 'feedback' | 'question' | 'optimization'
}

const COMMENTS_FILE = join(process.cwd(), '.data', 'comments.json')

function loadComments(): Comment[] {
  if (!existsSync(COMMENTS_FILE)) {
    return []
  }
  try {
    return JSON.parse(readFileSync(COMMENTS_FILE, 'utf-8'))
  } catch {
    return []
  }
}

function saveComments(comments: Comment[]) {
  mkdirSync(join(process.cwd(), '.data'), { recursive: true })
  writeFileSync(COMMENTS_FILE, JSON.stringify(comments, null, 2))
}

export async function GET() {
  const comments = loadComments()
  return NextResponse.json({ comments })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { functionId, featureId, text, type } = body

    if (!text || !type) {
      return NextResponse.json(
        { error: 'text und type sind erforderlich' },
        { status: 400 }
      )
    }

    const comments = loadComments()
    const newComment: Comment = {
      id: `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      functionId,
      featureId,
      text,
      author: 'Admin', // Später aus Session
      date: new Date().toISOString(),
      type: type || 'feedback',
    }

    comments.push(newComment)
    saveComments(comments)

    return NextResponse.json({ comment: newComment })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Fehler beim Speichern' },
      { status: 500 }
    )
  }
}
