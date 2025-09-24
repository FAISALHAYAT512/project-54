export default function AboutPage() {
  return (
    <div className="p-10 bg-gradient-to-b from-yellow-50 to-white min-h-screen">
      <h1 className="text-4xl font-bold text-green-800 mb-6 text-center">
        🇵🇰 About Pakistani Cuisine
      </h1>
      <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center mb-10">
        Pakistani food is a blend of regional flavors, rich spices, and
        centuries-old traditions. Each province contributes unique dishes that
        reflect the diverse culture of Pakistan.
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src="https://cdn.pixabay.com/photo/2017/06/02/18/24/indian-food-2362276_1280.jpg"
          alt="Pakistani food"
          className="rounded-2xl shadow-lg"
        />
        <p className="text-lg text-gray-600 flex items-center">
          From the smoky Chapli Kebabs of KPK to the spicy Biryani of Karachi
          and the sweet Halwa Puri breakfasts of Punjab, Pakistan is a paradise
          for food lovers.
        </p>
      </div>
    </div>
  );
}
