import React, { useContext, useEffect, useState } from "react"

import AdminHeader from "../components/AdminHeader"
import AdminSidebar from "../components/AdminSidebar"
import Footer from "../../components/Footer"
import AddJob from "../components/AddJob"

import base_url from "../../services/base_url"

import { FaLocationDot } from "react-icons/fa6"
import { FaTrash } from "react-icons/fa"

import {
  adminDeleteJobPostApi,
  adminListJobPostApi,
  getAdminApplicationApi
} from "../../services/allApi"

import { toast } from "react-toastify"
import { careerContext } from "../../contextApi/ContextApi"

function CareerList() {

  const [jobStatus, setJobStatus] = useState(true)
  const [applicationStatus, setApplicationStatus] = useState(false)

  const [jobList, setjoblist] = useState([])
  const [searchKey, setsearchKey] = useState("")

  const { addCareerStatus } = useContext(careerContext)

  const [applicationList, setApplicationList] = useState([])

  useEffect(() => {
    if (jobStatus) getJobList()
    if (applicationStatus) getApplications()
  }, [jobStatus, applicationStatus, addCareerStatus, searchKey])

  const getJobList = async () => {
    const response = await adminListJobPostApi(searchKey)
    if (response.status === 200) {
      setjoblist(response.data)
    }
  }

  const deleteJobPost = async (id) => {
    const response = await adminDeleteJobPostApi(id)
    if (response.status === 200) {
      toast.success("Job deleted successfully")
      getJobList()
    } else {
      toast.error("Something went wrong")
    }
  }

  const getApplications = async () => {
    const response = await getAdminApplicationApi()
    if (response.status === 200) {
      setApplicationList(response.data)
    }
  }

  const tabStyle = (active) =>
    active
      ? "p-3 border border-[#d4af37] bg-[#14141a] text-[#d4af37] rounded-t-sm cursor-pointer"
      : "p-3 border-b border-[#2a2a2a] text-gray-400 cursor-pointer hover:text-[#d4af37]"

  return (
    <>
      <AdminHeader />

      <div className="min-h-[60vh] grid grid-cols-1 md:grid-cols-4 bg-[#0b0b0f] text-white">

        <div className="md:col-span-1">
          <AdminSidebar />
        </div>

        <div className="md:col-span-3 px-4 md:px-6 py-5">

          <h1 className="text-center text-2xl text-[#d4af37] font-semibold my-6">
            Career Management
          </h1>

          {/* TABS */}
          <div className="flex justify-center">
            <div onClick={() => { setJobStatus(true); setApplicationStatus(false) }}
              className={tabStyle(jobStatus)}>
              Job Posts
            </div>

            <div onClick={() => { setJobStatus(false); setApplicationStatus(true) }}
              className={tabStyle(applicationStatus)}>
              Applications
            </div>
          </div>

          {/* JOB SECTION */}
          {jobStatus && (
            <>
              <div className="flex flex-col md:flex-row justify-between gap-3 mt-6">

                <input
                  type="text"
                  placeholder="Search by title..."
                  onChange={(e) => setsearchKey(e.target.value)}
                  className="p-2 w-full md:w-1/3 bg-[#14141a] border border-[#2a2a2a] text-white rounded-sm"
                />

                <AddJob />
              </div>

              <div className="grid gap-5 mt-6">

                {jobList.length > 0 ? jobList.map(job => (
                  <div key={job._id}
                    className="bg-[#14141a] border border-[#2a2a2a] rounded-lg p-5 shadow-lg">

                    <h1 className="text-xl text-[#d4af37] font-semibold">
                      {job.title}
                    </h1>

                    <p className="flex items-center gap-2 text-gray-400 mt-2">
                      <FaLocationDot className="text-[#d4af37]" />
                      {job.location}
                    </p>

                    <div className="text-gray-300 mt-3 space-y-1 text-sm">
                      <p><b>Type:</b> {job.jobType}</p>
                      <p><b>Salary:</b> {job.salary}</p>
                      <p><b>Qualification:</b> {job.qualification}</p>
                      <p><b>Experience:</b> {job.experience}</p>
                    </div>

                    <p className="text-gray-400 mt-3 text-sm">
                      {job.description}
                    </p>

                    <button
                      onClick={() => deleteJobPost(job._id)}
                      className="mt-4 flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      <FaTrash />
                      Delete
                    </button>

                  </div>
                )) : (
                  <h2 className="text-center text-gray-400">No Job Posts Available</h2>
                )}

              </div>
            </>
          )}

          {/* APPLICATIONS */}
          {applicationStatus && (
            <div className="mt-6 overflow-x-auto">

              {applicationList.length > 0 ? (

                <table className="w-full min-w-[900px] border border-[#2a2a2a]">

                  <thead className="bg-[#14141a] text-[#d4af37]">
                    <tr>
                      <th className="p-2 border border-[#2a2a2a]">Sl</th>
                      <th className="p-2 border border-[#2a2a2a]">Job</th>
                      <th className="p-2 border border-[#2a2a2a]">Name</th>
                      <th className="p-2 border border-[#2a2a2a]">Qualification</th>
                      <th className="p-2 border border-[#2a2a2a]">Email</th>
                      <th className="p-2 border border-[#2a2a2a]">Phone</th>
                      <th className="p-2 border border-[#2a2a2a]">Cover</th>
                      <th className="p-2 border border-[#2a2a2a]">Resume</th>
                    </tr>
                  </thead>

                  <tbody className="text-gray-300 text-sm">
                    {applicationList.map((app, index) => (
                      <tr key={app._id} className="text-center hover:bg-[#1c1c24]">
                        <td className="p-2 border border-[#2a2a2a]">{index + 1}</td>
                        <td className="p-2 border border-[#2a2a2a]">{app.jobTitle}</td>
                        <td className="p-2 border border-[#2a2a2a]">{app.fullname}</td>
                        <td className="p-2 border border-[#2a2a2a]">{app.qualification}</td>
                        <td className="p-2 border border-[#2a2a2a] break-all">{app.email}</td>
                        <td className="p-2 border border-[#2a2a2a]">{app.phone}</td>
                        <td className="p-2 border border-[#2a2a2a] max-w-[200px]">
                          {app.coverletter}
                        </td>
                        <td className="p-2 border border-[#2a2a2a]">
                          <a
                            href={`${base_url}/resumes/${app.resume}`}
                            className="text-[#d4af37] underline"
                          >
                            View
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>

              ) : (
                <h2 className="text-center text-gray-400">No Applications Found</h2>
              )}

            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  )
}

export default CareerList