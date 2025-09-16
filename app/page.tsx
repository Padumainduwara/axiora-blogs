import Link from 'next/link';
import { supabase } from '../lib/supabaseClient';

// Revalidate every hour
export const revalidate = 3600;

async function getPosts() {
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false }); // Aluthma post eka mulata

  if (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
  return posts;
}

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Axiora Blogs
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            Exploring Science, Technology, Engineering, and Mathematics
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Latest Posts</h2>
        
        {posts.length === 0 ? (
          <p className="text-center text-gray-500">No posts yet. Stay tuned!</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.id}>
                <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer group">
                  <div className="relative">
                    {post.image_url && (
                       <img
                          className="h-48 w-full object-cover"
                          src={post.image_url}
                          alt={post.title}
                        />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">
                      {post.title}
                    </h3>
                    <p className="mt-4 text-gray-500 text-sm">
                      {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}