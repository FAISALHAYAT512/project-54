export default function HomePage() {
  return (
    <section
      className="relative w-full h-[70vh] bg-cover bg-center flex items-center justify-center text-white"
      style={{
        backgroundImage:
          "url('https://cdn.pixabay.com/photo/2017/03/07/20/10/food-2125757_1280.jpg')",
      }}
    >
      <div className="bg-black bg-opacity-50 p-10 rounded-xl text-center">
        <h1 className="text-5xl font-extrabold mb-4">
          🍴 Famous Pakistani Dishes
        </h1>
        <p className="text-lg max-w-2xl">
          Experience the rich flavors of Pakistan – from spicy curries to
          delicious street food.
        </p>
      </div>
    </section>
  );
}
