import React, { useState, useEffect, useContext } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { latestBookApi } from "../../services/allApi";
import { Link, useNavigate } from "react-router-dom";
import { searchContext } from "../../contextApi/ContextApi";

function Home() {
  const [latestBooks, setLatestBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { globalSearchKey, setGlobalSearchKey } = useContext(searchContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchLatestBooks();
  }, []);

  const fetchLatestBooks = async () => {
    try {
      setLoading(true);
      const result = await latestBookApi();

      if (result.status === 200) {
        setLatestBooks(result.data);
      } else {
        setError("Please login to load books.");
      }
    } catch {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const gotoBooks = () => {
    navigate("/books");
  };

  return (
    <>
      <Header />

      <div className="bg-black text-white">

        {/* HERO */}
        <section className="w-full h-[85vh] bg-[url(/bg1.jpg)] bg-cover bg-center bg-fixed">
          <div className="w-full h-[85vh] bg-black/60 flex justify-center items-center">

            <div className="text-center w-[90%] md:w-[50%]">

              <h1 className="text-4xl md:text-5xl text-yellow-400 font-bold">
                Wonderful Gifts
              </h1>

              <h2 className="text-xl md:text-2xl text-gray-300 mt-2">
                Give your family and friends a book
              </h2>

              {/* SEARCH */}
              <div className="mt-6 flex items-center bg-[#111111] border border-yellow-500 p-2 rounded-full relative">

                <input
                  type="text"
                  placeholder="Search Books..."
                  className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none px-3"
                  onChange={(e) => setGlobalSearchKey(e.target.value)}
                />

                <FaMagnifyingGlass
                  onClick={gotoBooks}
                  className="text-yellow-400 text-xl absolute right-5 cursor-pointer"
                />

              </div>

            </div>

          </div>
        </section>

        {/* NEW ARRIVALS */}
        <section className="py-10 px-5 md:px-40">

          <h1 className="text-center text-yellow-400 text-2xl">
            New Arrivals
          </h1>

          <h1 className="text-center text-4xl font-bold mt-2">
            Explore Our Latest Collection
          </h1>

          {/* STATES */}
          {loading ? (
            <div className="flex justify-center items-center h-[300px] text-gray-400">
              Loading books...
            </div>
          ) : error ? (
            <div className="flex justify-center items-center h-[300px] text-red-400">
              {error}
            </div>
          ) : (
            <div className="mt-8">

              {latestBooks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                  {latestBooks.map((book) => (
                    <div
                      key={book._id}
                      className="bg-[#111111] rounded-xl overflow-hidden shadow-lg hover:shadow-yellow-500/30 transition-all"
                    >

                      <img
                        src={book.image || "/book1.jpg"}
                        alt={book.title}
                        className="h-[320px] w-full object-cover hover:scale-105 transition-all"
                      />

                      <div className="p-3 text-center">

                        <h2 className="text-lg font-semibold text-white">
                          {book.title}
                        </h2>

                        <p className="text-gray-400 text-sm truncate">
                          {book.description}
                        </p>

                        <h4 className="text-yellow-400 font-bold mt-1">
                          ₹{book.price}
                        </h4>

                      </div>

                    </div>
                  ))}

                </div>
              ) : (
                <p className="text-center text-gray-400">
                  No books available.
                </p>
              )}

            </div>
          )}

          <div className="flex justify-center mt-8">
            <Link to="/books">
              <button className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
                Explore More
              </button>
            </Link>
          </div>

        </section>

        {/* AUTHOR */}
        <section className="px-5 md:px-40 py-20 grid md:grid-cols-2 gap-10 items-center">

          <div>

            <h1 className="text-yellow-400 text-center">Featured Author</h1>

            <h2 className="text-3xl text-center font-bold mt-2">
              Captivates with every word
            </h2>

            <p className="text-gray-300 text-justify mt-4 leading-7">
              A featured author is a literary voice that resonates deeply with readers,
              creating immersive storytelling experiences that inspire imagination and emotion.
            </p>

            <p className="text-gray-300 text-justify mt-4 leading-7">
              Their writing blends creativity and meaning, leaving a lasting impression
              through powerful narratives and unforgettable characters.
            </p>

          </div>

          <div>
            <img
              src="/author.avif"
              className="w-full h-[450px] object-cover rounded-xl"
              alt="author"
            />
          </div>

        </section>

        {/* TESTIMONIAL */}
        <section className="text-center px-5 md:px-40 py-20">

          <h1 className="text-yellow-400">Testimonials</h1>

          <h2 className="text-3xl font-bold mt-2">
            See What Others Are Saying
          </h2>

          <div className="flex flex-col items-center mt-6">

            <img
              src="./john.webp"
              className="rounded-full w-[200px] h-[200px] object-cover border-2 border-yellow-500"
              alt="user"
            />

            <h3 className="mt-3 text-yellow-400 text-xl">John Luther</h3>

          </div>

          <p className="text-gray-300 mt-6 text-justify leading-7">
            This bookstore offers an excellent collection of books across various genres
            with smooth UI, fast delivery, and great user experience.
          </p>

        </section>

      </div>

      <Footer />
    </>
  );
}

export default Home;