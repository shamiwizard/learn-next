import { POSTS } from "@/app/page.tsx"

export default async function Post(props: PageProrps<'/posts/[id]'>) {
  const { id } = await props.params;
  const post = POSTS[id];
  
  return <div className="post">
  </div>
}
