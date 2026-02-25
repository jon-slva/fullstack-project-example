// 📁 /src/pages/index.js
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function Home() {
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLetsGoClick = () => {
    if (!goal.trim()) {
      setError('Please tell us about your goals to continue.');
      return;
    }
    setError('');
    localStorage.setItem('userGoal', goal.trim());
    router.push('/onboarding');
  };
  
  const cards = [
    {
      title: 'Advisor',
      description: 'Join a Thriving Global Community and Unlock Unlimited Opportunities',
      icon: '/icons/advisor-icon.svg',
    },
    {
      title: 'Startup Founder',
      description: 'Join a Thriving Global Community and Unlock Unlimited Opportunities',
      icon: '/icons/founder-icon.svg',
    },
    {
      title: 'Investor',
      description: 'Join a dynamic, global community of over 3,500 founders, executives, and investors.',
      icon: '/icons/investor-icon.svg',
    },
  ];

  return (
    <div className="flex h-screen">
      {/* Left side - Dark overlay */}
      <div className="w-1/2 bg-[#141021] relative flex flex-col">
        <div className="p-8">
          <Image src="/logo.png" alt="The Fourth Effect Logo" width={160} height={40} />
        </div>
        <div className="flex-1 flex items-center justify-center px-16">
          <p className="text-white text-2xl leading-relaxed text-center">
            Our mission is to close the gender power, wealth and funding gap by leveraging technology and community to democratize access to startup boards to change the board and innovation landscape.
          </p>
        </div>
      </div>

      {/* Right side - White background */}
      <div className="w-1/2 bg-white flex flex-col">
        <div className="p-8 flex justify-end">
          <Link 
            href="/login" 
            className="text-[#141021] hover:text-gray-600 transition-colors"
          >
            Sign In
          </Link>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center px-16 space-y-6">
          {cards.map((card, index) => (
            <button
              key={index}
              onClick={() => router.push('/onboarding')}
              className="w-full max-w-[480px] bg-white rounded-lg shadow-md p-6 flex items-center hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                <Image src={card.icon} alt={`${card.title} icon`} width={24} height={24} />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-[#141021] mb-1">{card.title}</h3>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
              <Image 
                src="/icons/arrow-right.svg" 
                alt="Arrow right" 
                width={24} 
                height={24} 
                className="ml-4"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  return { props: {} };
}