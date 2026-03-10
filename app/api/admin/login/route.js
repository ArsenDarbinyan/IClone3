import { NextResponse } from 'next/server'

// Simple admin credentials (in real app, use proper authentication)
const ADMIN_CREDENTIALS = {
  username: 'iclone547894441',
  password: 'Ad789iclone77880**na54//'
}

export async function POST(request) {
  try {
    const { username, password } = await request.json()
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      return NextResponse.json({ success: true, message: 'Login successful' })
    } else {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    )
  }
}
