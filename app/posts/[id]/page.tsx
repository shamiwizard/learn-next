// import { POSTS } from "../../page.tsx";
import { POSTS } from "@/app/page.tsx"

export default async function Post(props: PageProrps<'/posts/[id]'>) {
  const { id } = await props.params;
  console.log("POSTS", POSTS);
  const post = POSTS[id];
  
  return <div>
    <h1>{post.title}</h1>
  </div>
}
