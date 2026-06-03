import React, { useState, useContext } from 'react'
import { IoClose } from "react-icons/io5"
import { toast } from 'react-toastify'

import { careerContext } from '../../contextApi/ContextApi'
import { adminAddJobPostApi } from '../../services/allApi'

function AddJob() {

  const [modalStatus, setModalStatus] = useState(false)

  const [jobData, setJobData] = useState({
    title: "",
    location: "",
    jobType: "",
    salary: "",
    experience: "",
    qualification: "",
    description: ""
  })

  const { setAddCareerStatus } = useContext(careerContext)

  const handleReset = () => {
    setJobData({
      title: "",
      location: "",
      jobType: "",
      salary: "",
      experience: "",
      qualification: "",
      description: ""
    })
  }

  const handleSubmit = async () => {

    const {
      title, location, jobType, salary,
      experience, qualification, description
    } = jobData

    if (!title || !location || !jobType || !salary ||
        !experience || !qualification || !description) {
      toast.error("Enter valid inputs")
      return
    }

    const response = await adminAddJobPostApi(jobData)

    if (response.status === 200) {
      toast.success("Job post added")
      handleReset()
      setModalStatus(false)
      setAddCareerStatus(response)
    } else {
      toast.error("Something went wrong")
      if (response?.data) toast.info(response?.data)
    }
  }

  return (
    <>
      {/* BUTTON */}
      <button
        className="bg-[#d4af37] text-black p-2 rounded-sm hover:bg-[#f5cc4d] transition"
        onClick={() => setModalStatus(true)}
      >
        Add Job +
      </button>

      {/* MODAL */}
      {modalStatus && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">

          {/* MODAL BOX */}
          <div className="bg-[#14141a] border border-[#d4af37] rounded-2xl w-[500px] max-h-[90vh] flex flex-col">

            {/* HEADER */}
            <div className="flex justify-between items-center p-4 border-b border-[#2a2a2a]">
              <h1 className="text-xl text-[#d4af37] font-semibold">
                Add Job Post
              </h1>

              <button onClick={() => setModalStatus(false)} className="text-white">
                <IoClose className="text-2xl" />
              </button>
            </div>

            {/* BODY */}
            <div className="p-6 overflow-auto">

              <input
                placeholder="Job Title"
                value={jobData.title}
                onChange={(e) => setJobData({ ...jobData, title: e.target.value })}
                className="p-2 mb-3 w-full bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
              />

              <input
                placeholder="Location"
                value={jobData.location}
                onChange={(e) => setJobData({ ...jobData, location: e.target.value })}
                className="p-2 mb-3 w-full bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
              />

              <input
                placeholder="Job Type"
                value={jobData.jobType}
                onChange={(e) => setJobData({ ...jobData, jobType: e.target.value })}
                className="p-2 mb-3 w-full bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
              />

              <input
                placeholder="Salary"
                value={jobData.salary}
                onChange={(e) => setJobData({ ...jobData, salary: e.target.value })}
                className="p-2 mb-3 w-full bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
              />

              <input
                placeholder="Qualification"
                value={jobData.qualification}
                onChange={(e) => setJobData({ ...jobData, qualification: e.target.value })}
                className="p-2 mb-3 w-full bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
              />

              <input
                placeholder="Experience"
                value={jobData.experience}
                onChange={(e) => setJobData({ ...jobData, experience: e.target.value })}
                className="p-2 mb-3 w-full bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
              />

              <textarea
                placeholder="Description"
                value={jobData.description}
                onChange={(e) => setJobData({ ...jobData, description: e.target.value })}
                className="p-2 mb-3 w-full bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
                rows={4}
              />

            </div>

            {/* FOOTER */}
            <div className="flex justify-end gap-3 p-4 border-t border-[#2a2a2a]">

              <button
                onClick={handleReset}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Reset
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-[#d4af37] text-black rounded hover:bg-[#f5cc4d]"
              >
                Add
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  )
}

export default AddJob