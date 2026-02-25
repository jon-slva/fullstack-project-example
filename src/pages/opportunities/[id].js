// src/pages/board-opportunities/[id].js
import Layout from '@/components/Layout';
import Image from 'next/image';
import Link from 'next/link';

export default function OpportunityDetail({ opportunity }) {
  return (
    <Layout>
      <div className="py-8">
        <Link href="/opportunities" className="text-brand-blue mb-6 inline-flex items-center">
          &larr; Back to All Opportunities
        </Link>
        
        {opportunity ? (
          <div className="bg-white rounded-lg shadow-md p-6">
            {/* Header */}
            <div className="flex items-center mb-6">
              <div className="h-16 w-16 rounded-lg overflow-hidden mr-4">
                <Image 
                  src={opportunity.logo} 
                  alt={opportunity.company} 
                  width={64} 
                  height={64} 
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{opportunity.title}</h1>
                <p className="text-lg text-gray-700">{opportunity.company}</p>
                <div className="flex items-center mt-1">
                  <span className="text-gray-500 mr-3">{opportunity.location}</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                    {opportunity.type}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Detail content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-xl font-semibold mb-3">About the Opportunity</h2>
                <div className="prose max-w-none">
                  <p>{opportunity.description}</p>
                  
                  <h3 className="text-lg font-medium mt-6 mb-2">Requirements</h3>
                  <ul className="list-disc pl-5">
                    {opportunity.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                  
                  <h3 className="text-lg font-medium mt-6 mb-2">Responsibilities</h3>
                  <ul className="list-disc pl-5">
                    {opportunity.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                  
                  <h3 className="text-lg font-medium mt-6 mb-2">About {opportunity.company}</h3>
                  <p>{opportunity.companyDescription}</p>
                </div>
              </div>
              
              <div>
                <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-medium mb-4">Summary</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-500 block">Compensation</span>
                      <span className="font-medium">{opportunity.compensation}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 block">Time Commitment</span>
                      <span className="font-medium">{opportunity.timeCommitment}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 block">Posted</span>
                      <span className="font-medium">
                        {new Date(opportunity.postedDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500 block">Closing Date</span>
                      <span className="font-medium">
                        {new Date(opportunity.closingDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <button className="w-full bg-brand-blue text-white py-2 rounded-md hover:bg-blue-700 transition">
                      Express Interest
                    </button>
                    <button className="w-full mt-2 border border-gray-300 py-2 rounded-md hover:bg-gray-50 transition">
                      Save for Later
                    </button>
                  </div>
                </div>
                
                <div className="mt-6 bg-gray-50 p-5 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-medium mb-4">Skills Required</h3>
                  <div className="flex flex-wrap gap-2">
                    {opportunity.skills.map((skill) => (
                      <span key={skill} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium text-gray-700">Opportunity not found</h2>
            <p className="mt-2 text-gray-500">The opportunity you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export const getServerSideProps = async (context) => {
  return { notFound: true };
};