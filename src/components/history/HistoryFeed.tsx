import { Post } from "@/types/blog";
import ReactionButton from "./ReactionButton";
import styles from "@/styles/history/historyFeed.module.css";

async function getPosts(): Promise<Post[]> {
  const res = await fetch("http://127.0.0.1:8000/posts/", { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export default async function HistoryFeed() {
  const posts = await getPosts();
console.log("Posts recibidos de Python:", posts); // Mira esto en tu terminal negra de VS Code
  return (
    <div className={styles.feedContainer}>
      {posts.map((post) => (
        <article key={post.id} className={styles.postCard}>
          
          <div className={styles.postLayout}>
            {post.image_url && (
            <div className={styles.postImageContainer}>
                <img 
                  src={post.image_url} 
                  className={styles.postImage}
                  alt={post.title}
                />
              </div>
            )}
            
            <div className={styles.contentContainer}>
              <span className={styles.dateTag}>
                {new Date(post.created_at).toLocaleDateString('es-CO', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>

              <h3 className={styles.postTitle}>
                {post.title}
              </h3>
              <p className={styles.postText}>
                {post.content}
              </p>

              <div className={styles.actionsWrapper}>
                <ReactionButton 
                  postId={post.id} 
                  type="FIRE" 
                  count={post.fires} 
                  label="Fires" 
                />
                <ReactionButton 
                  postId={post.id} 
                  type="SUPERLIKE" 
                  count={post.superlikes} 
                  label="Superlikes" 
                />
                <ReactionButton 
                  postId={post.id} 
                  type="SAD" 
                  count={post.sads || 0} 
                  label="Sad" 
                />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}