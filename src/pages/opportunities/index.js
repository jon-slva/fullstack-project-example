// src/pages/board-opportunities/index.js
import { useState } from 'react';
import Layout from '@/components/Layout';
import Image from 'next/image';
import Link from 'next/link';
// import styles from '@/styles/FullPageModule.module.css';

export default function BoardOpportunitiesPage({ opportunities, totalCount }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Temporary data for demonstration
  const dummyOpportunities = [
    {
      id: 1,
      title: 'Advisory Board Member for a Retail Startup',
      company: 'PreLoveYou.com',
      description:
        "PreLoveYou.com is at the forefront of revolutionizing children's fashion through a sustainable, circular model. Our Platform empowers...",
      skills: ['Retail', 'Sustainability', 'Fashion'],
      logo: '/globe.svg',
    },
    {
      id: 2,
      title: 'Advisory Board Member for a Tech Startup',
      company: 'WindowPain.com',
      description:
        "WindowPain.com is at the forefront of revolutionizing children's fashion through a sustainable, circular model. Our Platform empowers...",
      skills: ['Sass', 'Customer Facing', 'Tech'],
      logo: '/window.svg',
    },
    {
      id: 3,
      title: 'Advisory Board Startup',
      company: 'PreLoveYou.com',
      description:
        "PreLoveYou.com is a revolutionizing children's fashion through a sustainable, circular model. Our Platform empowers...",
      skills: ['Retail', 'Sustainability', 'Fashion'],
      logo: '/globe.svg',
    },
  ];

  // Pagination handlers
  const handlePageChange = (page) => {
    setCurrentPage(page);
    // If implementing client-side pagination, you'd filter data here
    // For SSR pagination, you'd use router.push with query params
  };

  return (
    <Layout>
      <div className="py-8">
        <h1 className="text-2xl font-bold mb-6">Board & Investment Opportunities</h1>

        {/* Filters and sorting */}
        <div className="flex flex-col md:flex-row justify-between mb-6">
          <div className="flex gap-4 mb-4 md:mb-0">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="all">All Opportunities</option>
              <option value="board">Board Positions</option>
              <option value="investment">Investment Only</option>
              <option value="advisory">Advisory Roles</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="company">Company Name</option>
            </select>
          </div>

          <div>
            <span className="text-gray-500">
              Showing {dummyOpportunities.length} of {totalCount} opportunities
            </span>
          </div>
        </div>

        {/* Opportunities List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dummyOpportunities.map((opportunity) => (
            <div
              key={opportunity.id}
              className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-4 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={opportunity.logo}
                        alt={opportunity.company}
                        width={48}
                        height={48}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="ml-3">
                      <h3 className="font-medium text-gray-900">{opportunity.company}</h3>
                      <p className="text-sm text-gray-500">{opportunity.location}</p>
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {opportunity.type}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h4 className="text-lg font-medium mb-2">{opportunity.title}</h4>
                <p className="text-gray-700 mb-4">{opportunity.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {opportunity.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Posted {new Date(opportunity.postedDate).toLocaleDateString()}
                  </span>
                  <Link
                    href={`/opportunities/${opportunity.id}`}
                    className="bg-brand-blue text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalCount > 0 && (
          <div className="mt-8 flex justify-center">
            <nav className="flex items-center gap-1">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded-md border border-gray-300 disabled:opacity-50"
              >
                Previous
              </button>

              {[...Array(Math.ceil(totalCount / 9))].map((_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={`px-3 py-1 rounded-md ${
                    currentPage === i + 1 ? 'bg-brand-blue text-white' : 'border border-gray-300'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === Math.ceil(totalCount / 9)}
                className="px-3 py-1 rounded-md border border-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </nav>
          </div>
        )}
      </div>
    </Layout>
  );
}

export const getServerSideProps = async () => {
  return {
    props: {
      opportunities: [],
      totalCount: 0,
    },
  };
};
