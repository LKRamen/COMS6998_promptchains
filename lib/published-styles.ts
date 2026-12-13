type Post = { style: string; upvotes: number; username: string };
export function publishedStyles(posts: Post[]) {
  const groups = new Map<string, { posts: number; likes: number; creators: Set<string> }>();
  for (const post of posts) {
    const style = post.style || "Other";
    const group = groups.get(style) ?? { posts: 0, likes: 0, creators: new Set<string>() };
    group.posts++;
    group.likes += Number(post.upvotes);
    if (post.username) group.creators.add(post.username);
    groups.set(style, group);
  }
  return Array.from(groups, ([style, group]) => ({
    style, posts: group.posts, likes: group.likes, creators: group.creators.size,
  })).sort((a,b) => b.posts - a.posts || b.likes - a.likes);
}
