const About = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 py-12 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        About This Website
      </h1>

      <p className="text-gray-700 leading-relaxed mb-6">
        This website uses the
        <span className="text-blue-500 font-medium"> REST Countries API </span>
        to display comprehensive information about countries from around the
        world.
      </p>
      <p className="text-gray-700 leading-relaxed mb-6">
        Explore our data to learn about country names, capitals, regions,
        populations, flags, and much more. Whether you’re curious about a
        particular country or looking for insights about global regions, our
        interactive explorer makes it easy.
      </p>
      <p className="text-gray-700 leading-relaxed">
        Our goal is to build a fully responsive and modern web application using
        the latest technologies, including React Router v7 for seamless routing
        and Tailwind CSS for a beautiful, responsive user interface.
      </p>
    </section>
  );
};

export default About;
