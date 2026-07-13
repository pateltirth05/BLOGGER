// import React from 'react'
import "../style/auth.css"
import "../style/style.css"
const AuthLeftbar = () => {
  return (
   <>
    <section className="auth-visual">
    <div className="brand">
      <svg className="mark" viewBox="0 0 26 26" fill="none">
        <path d="M4 21 Q4 5 20 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="20" cy="5" r="2" fill="currentColor"/>
      </svg>
      BlogForge
    </div>

    <div className="auth-illustration">
      {/* <!-- Signature element: a single continuous line — a quill nib that
           unspools into the lines of a written page. Drawn once, drawn deliberately. --> */}
      <svg viewBox="0 0 380 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M60 40
                 C 90 20, 130 20, 150 45
                 C 168 68, 150 90, 120 92
                 C 220 95, 300 100, 305 130
                 C 308 150, 260 152, 130 150
                 C 260 155, 320 165, 318 190
                 C 316 212, 250 210, 100 205
                 C 230 212, 300 222, 296 245
                 C 293 262, 210 258, 70 250"
              stroke="white" stroke-width="1.4" stroke-linecap="round" opacity="0.9"/>
        <path d="M40 45 L60 40 L52 62 Z" fill="white"/>
        <line x1="52" y1="62" x2="70" y2="250" stroke="white" stroke-width="1" stroke-dasharray="1 5" opacity="0.5"/>
      </svg>
    </div>

    <div className="auth-quote">
      <p>Give it a title. It writes the draft. You make it yours.</p>
      <span>Every post starts as a title and ends as your voice.</span>
    </div>
  </section>
   </>
  )
}

export default AuthLeftbar