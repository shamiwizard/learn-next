import Image from "next/image";
import Link from "next/link";

export const POSTS = [
  {
    id: 1,
    title: 'Test',
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
    img: "https://www.dogseechew.in/storage/editor_61ef6aa53fc7d-joe-caione-qo-pif84vxg-unsplash-min.jpg"
  },
  {
    id: 2,
    title: 'Test 1',
    description: 'It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
    img: "https://www.dogseechew.in/storage/editor_61ef6aa53fc7d-joe-caione-qo-pif84vxg-unsplash-min.jpg"
  },
  {
    id: 3,
    title: 'Test 2',
    description: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.',
    img: "https://www.dogseechew.in/storage/editor_61ef6aa53fc7d-joe-caione-qo-pif84vxg-unsplash-min.jpg"
  }
];

export default function Home() {
  return <div className="posts flex flex-col gap-10 justify-center items-center relative">
    { POSTS.map((post) => Post(post)) }
  </div>
}

function Post(post: object) {
  return <Link href={`/posts/${post.id}`} key={post.id}>
  <div className="post w-2xl text-center border rounded-lg border-gray-700 p-5 relative">
        <Image src={post.img} alt={post.title} className="inline pb-3" width={1000} height={1000} />
        <h1 className="pb-3">{post.title}</h1>
        <p>{post.description}</p>
      </div>
      </Link>

}
