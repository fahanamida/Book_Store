import React, { useState, useEffect, useContext } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

import { allBooksApi } from "../../services/allApi";
import { searchContext } from "../../contextApi/ContextApi";

function AllBook() {
  const [collapse, setCollapse] = useState(false);
  const [token, setToken] = useState("");
  const [bookList, setBookList] = useState([]);
  const [allCategory, setAllCategory] = useState([]);
  const [tempBooks, setTempBooks] = useState([]);

  const { globalSearchKey, setGlobalSearchKey } = useContext(searchContext);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      getAllBooks();
      setToken(sessionStorage.getItem("token"));
    } else {
      setToken("");
    }
  }, [globalSearchKey]);

  const getAllBooks = async () => {
    const response = await allBooksApi(globalSearchKey);

    if (response.status === 200) {
      const allBooks = response?.data;

      setBookList(allBooks);
      setTempBooks(allBooks);

      const tempArray = [];
      allBooks.forEach((item) => {
        if (!tempArray.includes(item.category)) {
          tempArray.push(item.category);
        }
      });

      setAllCategory(tempArray);
    }
  };

  const filterBooks = (category) => {
    if (category === "no-filter") {
      getAllBooks();
    } else {
      const filter = tempBooks.filter((item) =>
        item.category.toLowerCase().includes(category.toLowerCase())
      );
      setBookList(filter);
    }
  };

  return (
    <>
      <Header />

      {token ? (
        <div className="min-h-screen py-10 px-5 bg-black text-white">

          {/* Title */}
          <h1 className="text-3xl text-center text-yellow-400 font-bold mb-6">
            Collections
          </h1>

          {/* Search */}
          <div className="flex justify-center items-center mb-6">
            <input
              type="text"
              placeholder="Search By Title"
              className="placeholder-gray-400 border border-yellow-500 bg-gray-900 text-white py-3 px-3 w-[60%] md:w-[40%] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              onChange={(e) => setGlobalSearchKey(e.target.value)}
            />
          </div>

          {/* Layout */}
          <div className={!collapse && "md:grid grid-cols-5 gap-6"}>

            {/* Sidebar */}
            <div className="col-span-1 bg-[#111111] p-4 rounded-lg border border-yellow-500">

              <div className="flex justify-between items-center">
                <h1 className="text-xl text-yellow-400 font-bold">Filters</h1>

                <button
                  className="text-yellow-400 text-2xl"
                  onClick={() => setCollapse(!collapse)}
                >
                  <GiHamburgerMenu />
                </button>
              </div>

              {!collapse && (
                <div className="mt-5">

                  {allCategory.length > 0 &&
                    allCategory.map((item) => (
                      <div className="my-3" key={item}>
                        <input
                          type="radio"
                          id={item}
                          name="filter"
                          onClick={() => filterBooks(item)}
                        />
                        <label
                          htmlFor={item}
                          className="ml-2 text-gray-300 hover:text-yellow-400"
                        >
                          {item}
                        </label>
                      </div>
                    ))}

                  <div className="my-3">
                    <input
                      type="radio"
                      id="no-filter"
                      name="filter"
                      onClick={() => filterBooks("no-filter")}
                    />
                    <label
                      htmlFor="no-filter"
                      className="ml-2 text-yellow-400"
                    >
                      All
                    </label>
                  </div>

                </div>
              )}
            </div>

            {/* Books Section */}
            <div className="col-span-4 mt-5">

              <div className="flex flex-wrap justify-center gap-6">

                {bookList.filter(item => item.status === "approved").length > 0 ? (
                  bookList
                    .filter(item => item.status === "approved")
                    .map((item) => (
                      <div
                        key={item._id}
                        className="w-[70%] md:w-[16rem] bg-[#111111] border border-yellow-500 rounded-xl shadow-lg hover:shadow-yellow-500/30 transition-all duration-300 text-center overflow-hidden"
                      >

                        <Link to={`/books/${item?._id}/view`}>
                          <img
                            src={item.image}
                            alt=""
                            className="h-[320px] w-full object-cover hover:scale-105 transition-all duration-300"
                          />
                        </Link>

                        <div className="p-3">

                          <h2 className="text-lg text-white font-semibold">
                            {item.title}
                          </h2>

                          <h4 className="text-yellow-400 font-bold mt-1">
                            ${item.price}
                          </h4>

                        </div>
                      </div>
                    ))
                ) : (
                  <h2 className="text-center text-red-400 text-2xl">
                    No book available !!!
                  </h2>
                )}

              </div>
            </div>

          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-black flex flex-col justify-center items-center text-white px-5">

          <img
            src="https://tse4.mm.bing.net/th/id/OIP.PRfU1liK6MJkrVQ8XlhiRAHaEH?pid=Api&P=0&h=180"
            alt="login"
            className="w-[250px] md:w-[300px] mb-5 border border-yellow-500 rounded-lg"
          />

          <p className="text-lg text-center">
            Please{" "}
            <Link to={"/login"} className="text-yellow-400 underline">
              Login
            </Link>{" "}
            To View All Books
          </p>

        </div>
      )}

      <Footer />
    </>
  );
}

export default AllBook;