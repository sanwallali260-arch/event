const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-purple-700 mb-6">
        Welcome to Eventify
      </h2>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        We specialize in organizing weddings, corporate events, and private
        parties. Our mission is to turn your ideas into unforgettable
        experiences.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-8">
        <img
          src="lali1"
          alt="Wedding Event"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
        <img
          src="lali2"
          alt="Corporate Event"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
      </div>
    </section>
  );
};

export default HomePage;
