import React from "react";
import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import blogs from "../data/blogs.js";
import "./Blog.css";

export default function Blog() {
  return (
    <section id="blog" className="blog-section reveal">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><BookOpen size={15} /> Notes</p>
          <h2 className="display-heading">Ideas in progress.</h2>
        </div>
        <a className="write-button" href="https://github.com/Eshwar954" target="_blank" rel="noreferrer">
          Read on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <p className="section-intro">
        Technical notes, lessons learned, and the ideas behind the work. New writing will appear here as it is published.
      </p>

      {blogs.length === 0 ? (
        <div className="blog-empty">
          <div>
            <h3>The notebook is open.</h3>
            <p>Fresh notes are being shaped. Check back soon for the first entry.</p>
          </div>
          <span className="empty-rule" aria-hidden="true" />
        </div>
      ) : (
        <div className="blog-list">
          {blogs.map((post, index) => (
            <article className="blog-card" key={post.id || post.title} style={{ "--card-index": index }}>
              <div className="blog-card-topline">
                <span>{post.date}</span>
                <span><Clock3 size={14} /> {post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              {!!post.tags?.length && (
                <div className="blog-tags">
                  {post.tags.map((tag) => <span key={tag}>#{tag}</span>)}
                </div>
              )}
              {post.href && (
                <a className="text-link" href={post.href} target="_blank" rel="noreferrer">
                  Read note <ArrowUpRight size={15} />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}