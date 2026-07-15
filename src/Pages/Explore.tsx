import HeroPost from "../components/HeroPost"
import Navbar from "../components/Navbar"
import "../style/reader.css"
import "../style/style.css"
const Explore = () => {
  return (
    <>
    <Navbar/>
    <div className="container">
<HeroPost/>
    <div class="article-grid">

    <a href="post.html" class="article-card">
      <div class="article-thumb">
        <svg viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="18" stroke="#111" stroke-width="1.2"/><path d="M30 12v6M30 42v6M12 30h6M42 30h6" stroke="#111" stroke-width="1.2"/></svg>
      </div>
      <h3>Why Most Habit Trackers Fail By Week Three</h3>
      <p class="excerpt">Most habit apps optimize for logging, not for the friction that makes people stop logging in the first place.</p>
      <div class="byline">
        <div class="avatar-sm">T</div>
        <div class="who"><strong>Tirth Patel</strong><span>Jul 9 · 4 min read</span></div>
      </div>
      <div class="article-foot">
        <div class="stats">
          <span>💬 6</span>
          <span>♡ 34</span>
        </div>
      </div>
    </a>

    <a href="post.html" class="article-card">
      <div class="article-thumb">
        <svg viewBox="0 0 60 60" fill="none"><rect x="14" y="14" width="32" height="32" rx="3" stroke="#111" stroke-width="1.2"/><path d="M14 24h32M24 14v32" stroke="#111" stroke-width="1"/></svg>
      </div>
      <h3>A Beginner's Case for Learning Postgres Before an ORM</h3>
      <p class="excerpt">Reaching for an ORM on day one hides the exact concepts you need to debug it later.</p>
      <div class="byline">
        <div class="avatar-sm">T</div>
        <div class="who"><strong>Tirth Patel</strong><span>Jul 8 · 5 min read</span></div>
      </div>
      <div class="article-foot">
        <div class="stats">
          <span>💬 11</span>
          <span>♡ 52</span>
        </div>
      </div>
    </a>

    <a href="post.html" class="article-card">
      <div class="article-thumb">
        <svg viewBox="0 0 60 60" fill="none"><path d="M16 44 L30 16 L44 44 Z" stroke="#111" stroke-width="1.2" stroke-linejoin="round"/></svg>
      </div>
      <h3>Middleware, Explained Without the Analogies</h3>
      <p class="excerpt">Every tutorial calls middleware a "sandwich." Here's what it actually is in Express.</p>
      <div class="byline">
        <div class="avatar-sm">T</div>
        <div class="who"><strong>Tirth Patel</strong><span>Jul 2 · 3 min read</span></div>
      </div>
      <div class="article-foot">
        <div class="stats">
          <span>💬 3</span>
          <span>♡ 19</span>
        </div>
      </div>
    </a>

    <a href="post.html" class="article-card">
      <div class="article-thumb">
        <svg viewBox="0 0 60 60" fill="none"><circle cx="22" cy="30" r="9" stroke="#111" stroke-width="1.2"/><circle cx="38" cy="30" r="9" stroke="#111" stroke-width="1.2"/></svg>
      </div>
      <h3>Picking a Second Language After JavaScript</h3>
      <p class="excerpt">TypeScript is the obvious next step, but it's a dialect, not a second language.</p>
      <div class="byline">
        <div class="avatar-sm">T</div>
        <div class="who"><strong>Tirth Patel</strong><span>Jun 29 · 7 min read</span></div>
      </div>
      <div class="article-foot">
        <div class="stats">
          <span>💬 8</span>
          <span>♡ 41</span>
        </div>
      </div>
    </a>

    <a href="post.html" class="article-card">
      <div class="article-thumb">
        <svg viewBox="0 0 60 60" fill="none"><path d="M14 30h32M30 14v32" stroke="#111" stroke-width="1.2"/></svg>
      </div>
      <h3>Docker for People Who Just Want Their App to Run</h3>
      <p class="excerpt">You don't need to understand every layer to get real value from containers on day one.</p>
      <div class="byline">
        <div class="avatar-sm">T</div>
        <div class="who"><strong>Tirth Patel</strong><span>Jun 24 · 5 min read</span></div>
      </div>
      <div class="article-foot">
        <div class="stats">
          <span>💬 14</span>
          <span>♡ 63</span>
        </div>
      </div>
    </a>

    <a href="post.html" class="article-card">
      <div class="article-thumb">
        <svg viewBox="0 0 60 60" fill="none"><path d="M20 40 L30 18 L40 40" stroke="#111" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 33h14" stroke="#111" stroke-width="1.2"/></svg>
      </div>
      <h3>What a CGPA Actually Predicts (And What It Doesn't)</h3>
      <p class="excerpt">Grades measure something real. They just don't measure the thing most job postings claim to want.</p>
      <div class="byline">
        <div class="avatar-sm">T</div>
        <div class="who"><strong>Tirth Patel</strong><span>Jun 20 · 4 min read</span></div>
      </div>
      <div class="article-foot">
        <div class="stats">
          <span>💬 9</span>
          <span>♡ 47</span>
        </div>
      </div>
    </a>

  </div>
    </div>
    </>
  )
}

export default Explore