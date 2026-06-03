import React from 'react'

import Footer from '../../components/Footer'
import AdminSidebar from '../components/AdminSidebar'
import AdminHeader from '../components/AdminHeader'

import { SiBookstack } from "react-icons/si"
import { FaUsers } from "react-icons/fa"
import { GrUserWorker } from "react-icons/gr"

import HighchartsReact from 'highcharts-react-official'
import HighCharts from 'highcharts'

function DashBoard() {

  const graphOptions = {
    chart: {
      type: 'column',
      backgroundColor: '#14141a'
    },
    title: {
      text: 'Added vs Purchased',
      style: { color: '#d4af37' }
    },
    xAxis: {
      categories: ['User1', 'User2', 'User3', 'User4', 'User5', 'User6'],
      labels: { style: { color: '#ccc' } }
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Books',
        style: { color: '#ccc' }
      },
      labels: { style: { color: '#ccc' } }
    },
    plotOptions: {
      column: {
        borderWidth: 0
      }
    },
    legend: {
      itemStyle: { color: '#ccc' }
    },
    series: [
      {
        name: 'Users',
        color: '#d4af37',
        data: [387, 280, 129, 64, 54, 34]
      },
      {
        name: 'Books',
        color: '#f5cc4d',
        data: [45, 140, 10, 140, 19, 113]
      }
    ]
  }

  const pieOptions = {
    chart: {
      type: 'pie',
      backgroundColor: '#14141a'
    },
    title: {
      text: 'Overview of BookStore',
      style: { color: '#d4af37' }
    },
    tooltip: {
      valueSuffix: '%'
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        dataLabels: {
          enabled: true,
          style: { color: '#fff' }
        }
      }
    },
    series: [
      {
        name: 'Percentage',
        colorByPoint: true,
        data: [
          { name: 'Purchase', y: 55, color: '#d4af37' },
          { name: 'Books', y: 26, color: '#f5cc4d', sliced: true, selected: true },
          { name: 'Users', y: 10, color: '#a68a2a' },
          { name: 'Career', y: 5, color: '#8c6f12' }
        ]
      }
    ]
  }

  const cardStyle =
    "bg-[#14141a] border border-[#2a2a2a] rounded-xl shadow-lg py-8 text-center text-white"

  const titleStyle =
    "text-xl flex justify-center items-center gap-3 text-[#d4af37]"

  return (
    <>
      <AdminHeader />

      <div className='min-h-[60vh] grid grid-cols-1 md:grid-cols-4 bg-[#0b0b0f] text-white'>

        {/* SIDEBAR */}
        <div className='col-span-1'>
          <AdminSidebar />
        </div>

        {/* MAIN */}
        <div className='col-span-3 p-5'>

          {/* CARDS */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mb-8'>

            <div className={cardStyle}>
              <h1 className={titleStyle}>
                <SiBookstack className='text-4xl text-[#d4af37]' />
                Total Books
              </h1>
              <h2 className='text-2xl mt-3 text-[#f5cc4d]'>100+</h2>
            </div>

            <div className={cardStyle}>
              <h1 className={titleStyle}>
                <FaUsers className='text-4xl text-[#d4af37]' />
                Total Users
              </h1>
              <h2 className='text-2xl mt-3 text-[#f5cc4d]'>100+</h2>
            </div>

            <div className={cardStyle}>
              <h1 className={titleStyle}>
                <GrUserWorker className='text-4xl text-[#d4af37]' />
                Employees
              </h1>
              <h2 className='text-2xl mt-3 text-[#f5cc4d]'>100+</h2>
            </div>

          </div>

          {/* CHARTS */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

            <div className='bg-[#14141a] border border-[#2a2a2a] p-4 rounded-xl'>
              <HighchartsReact highcharts={HighCharts} options={graphOptions} />
            </div>

            <div className='bg-[#14141a] border border-[#2a2a2a] p-4 rounded-xl'>
              <HighchartsReact highcharts={HighCharts} options={pieOptions} />
            </div>

          </div>

        </div>
      </div>

      <Footer />
    </>
  )
}

export default DashBoard