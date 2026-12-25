import { blogPosts } from '../data/content'
import { Stagger, StaggerItem } from './Reveal'

export function Blog() {
  return (
    <section id="blog" className="blog paper">
      <div className="wrap">
        <div className="blog__head">
          <h2>Blog</h2>
          <p>Uchta maqola tayyorlanmoqda. Mavzulari quyida.</p>
        </div>
        <Stagger className="blog__list">
          {blogPosts.map((post) => (
            <StaggerItem key={post.slug}>
              <article>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span>{post.tag}</span>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
