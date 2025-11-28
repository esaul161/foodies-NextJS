export default function Share({ params }) {
  const { slug } = params;

  return (
    <div>
      <h1>Meal: {slug}</h1>
      <p>This is the page for the meal with the slug "{slug}".</p>
    </div>
  );
}