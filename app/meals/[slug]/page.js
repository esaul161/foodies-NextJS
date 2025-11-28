import Link from "next/link";
export default function MealsDetails({ params }) {
  const { slug } = params;

  return (
    <div>
      <h1>Meal Details: {slug}</h1>
      <Link href="/meals">Back to Meals</Link>
    </div>
  );
}