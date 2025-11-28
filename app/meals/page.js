import Link from "next/link";

export default function Meals({ params }) {
  const { slug } = params;

  return (
    <div>
      <h1>Meals: {slug}</h1>
      <Link href="/meals/share">Share</Link>
    </div>
  );
};