import React, { useEffect, useState, useContext, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../../components/Footer";

import { FaLocationDot } from "react-icons/fa6";
import { RiShareForward2Fill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

import { ListJobPostApi, applyJobPostApi } from "../../services/allApi";
import { searchContext } from "../../contextApi/ContextApi";
import { toast } from "react-toastify";

function Career() {

  const [modalStatus, setModalStatus] = useState(false);
  const [careerList, setCareerlist] = useState([]);
  const [loginStatus, setLoginStatus] = useState("");
  const [searchKey, setSearchKey] = useState("");

  const [careerData, setCareerData] = useState({
    fullname: "",
    qualification: "",
    email: "",
    coverletter: "",
    phone: "",
    resume: "",
    jobId: "",
    jobTitle: ""
  });

  const fileInputRef = useRef();

  const { setGlobalSearchKey } = useContext(searchContext);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      getCareerList();
      setLoginStatus(sessionStorage.getItem("token"));
    } else {
      setLoginStatus("");
    }
  }, [searchKey]);

  const getCareerList = async () => {
    const response = await ListJobPostApi(searchKey);

    if (response.status === 200) {
      setCareerlist(response.data);
    }
  };

  const openModel = (id, title) => {
    setModalStatus(true);
    setCareerData({ ...careerData, jobId: id, jobTitle: title });
  };

  const handleReset = () => {
    setCareerData({
      fullname: "",
      qualification: "",
      email: "",
      coverletter: "",
      phone: "",
      resume: "",
      jobId: "",
      jobTitle: ""
    });
    fileInputRef.current.value = "";
  };

  const handleApplyJob = async () => {

    const {
      fullname,
      qualification,
      email,
      phone,
      coverletter,
      resume,
      jobId,
      jobTitle
    } = careerData;

    if (!fullname || !qualification || !email || !phone || !coverletter || !resume || !jobId || !jobTitle) {
      toast.warning("Enter Valid Inputs !!");
      return;
    }

    const formData = new FormData();
    for (let i in careerData) {
      formData.append(i, careerData[i]);
    }

    const response = await applyJobPostApi(formData);

    if (response.status === 200) {
      toast.success("Application Sent !!");
      handleReset();
      setModalStatus(false);
    } else {
      toast.error("Something Went Wrong !!");
    }
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-black text-white px-5 md:px-40 py-10">

        {/* Title */}
        <h1 className="text-4xl text-center text-yellow-400 font-bold">
          Career
        </h1>

        <p className="text-gray-300 text-justify my-6 leading-7">
          Your career is more than just a job — it’s a journey of growth, learning, and self-discovery.
          Choosing the right path helps you build a future aligned with your goals and passion.
        </p>

        {/* Section */}
        <h1 className="text-2xl text-yellow-400 font-semibold mb-5">
          Current Openings
        </h1>

        {loginStatus ? (

          <div>

            {/* Search */}
            <div className="flex justify-center mb-6">
              <input
                type="text"
                placeholder="Search Job Title..."
                className="w-[60%] md:w-[40%] p-3 bg-gray-900 border border-yellow-500 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 outline-none"
                onChange={(e) => setSearchKey(e.target.value)}
              />
            </div>

            {/* Jobs */}
            {careerList.length > 0 ? (

              careerList.map((career) => (
                <div
                  key={career._id}
                  className="bg-[#111111] border border-yellow-500 rounded-xl p-5 mb-5 shadow-lg hover:shadow-yellow-500/20 transition-all"
                >

                  <h1 className="text-2xl font-bold text-white">
                    {career.title}
                  </h1>

                  <hr className="border-yellow-500 my-3" />

                  <p className="flex items-center gap-2 text-gray-300">
                    <FaLocationDot className="text-yellow-400" />
                    {career.location}
                  </p>

                  <p className="text-gray-300 mt-2">Job Type: {career.jobType}</p>
                  <p className="text-gray-300 mt-2">Salary: {career.salary}</p>
                  <p className="text-gray-300 mt-2">Qualification: {career.qualification}</p>
                  <p className="text-gray-300 mt-2">Experience: {career.experience}</p>
                  <p className="text-gray-300 mt-2">{career.description}</p>

                  <button
                    onClick={() => openModel(career._id, career.title)}
                    className="mt-5 flex items-center gap-2 bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-400 transition"
                  >
                    Apply <RiShareForward2Fill />
                  </button>

                </div>
              ))

            ) : (
              <h2 className="text-center text-red-400 text-xl">
                No Jobs Posted Yet
              </h2>
            )}

          </div>

        ) : (

          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <img
              src="./logintry.jpg"
              className="w-[250px] border border-yellow-500 rounded-lg mb-4"
            />

            <p className="text-gray-300">
              Please{" "}
              <Link to="/login" className="text-yellow-400 underline">
                Login
              </Link>{" "}
              to view career openings
            </p>
          </div>

        )}

        {/* MODAL */}
        {modalStatus && (
          <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">

            <div className="w-[90%] md:w-[500px] bg-[#111111] border border-yellow-500 rounded-2xl overflow-hidden">

              {/* Header */}
              <div className="flex justify-between items-center p-4 bg-black border-b border-yellow-500">
                <h1 className="text-yellow-400 text-xl font-bold">
                  Application Form
                </h1>

                <button onClick={() => setModalStatus(false)}>
                  <IoClose className="text-yellow-400 text-2xl" />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 grid grid-cols-2 gap-3">

                <input className="input" placeholder="Full Name"
                  value={careerData.fullname}
                  onChange={(e) => setCareerData({ ...careerData, fullname: e.target.value })}
                />

                <input
  className="input"
  placeholder="Qualification"
  value={careerData.qualification}
  onChange={(e) =>
    setCareerData({ ...careerData, qualification: e.target.value })
  }
/>

<input
  className="input"
  placeholder="Email"
  value={careerData.email}
  onChange={(e) =>
    setCareerData({ ...careerData, email: e.target.value })
  }
/>

<input
  className="input"
  placeholder="Phone"
  value={careerData.phone}
  onChange={(e) =>
    setCareerData({ ...careerData, phone: e.target.value })
  }
/>

<textarea
  className="col-span-2 input"
  placeholder="Cover Letter"
  value={careerData.coverletter}
  onChange={(e) =>
    setCareerData({ ...careerData, coverletter: e.target.value })
  }
/>

                <input
                  ref={fileInputRef}
                  type="file"
                  className="col-span-2 text-yellow-400"
                  onChange={(e) =>
                    setCareerData({ ...careerData, resume: e.target.files[0] })
                  }
                />

              </div>

              {/* Footer */}
              <div className="flex justify-end gap-3 p-4 border-t border-yellow-500">

                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500"
                >
                  Reset
                </button>

                <button
                  onClick={handleApplyJob}
                  className="px-4 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400"
                >
                  Apply
                </button>

              </div>

            </div>
          </div>
        )}

      </div>

      <Footer />

      {/* reusable input style */}
      <style>
        {`
          .input{
            padding:10px;
            background:#0f0f0f;
            border:1px solid #facc15;
            border-radius:8px;
            color:white;
            outline:none;
          }
        `}
      </style>

    </>
  );
}

export default Career;