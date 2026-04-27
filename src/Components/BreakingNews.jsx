import React from 'react';
import Marquee from 'react-fast-marquee';

const headlines = [
  {
    id: 1,
    title: "AI Automation Is Replacing Entry-Level Jobs Faster Than Expected"
  },
  {
    id: 2,
    title: "Bangladesh Tech Startups See Massive Growth in 2026"
  },
  {
    id: 3,
    title: "Freelancers Shift to AI Tools to Boost Productivity and Income"
  },
  {
    id: 4,
    title: "Global Economy Faces Uncertainty Amid Rising Inflation Trends"
  },
  {
    id: 5,
    title: "New Cybersecurity Threats Target Small Online Businesses"
  },
  {
    id: 6,
    title: "Students Turn to Skill-Based Learning Over Traditional Degrees"
  },
  {
    id: 7,
    title: "E-commerce Boom Continues Across South Asia Markets"
  },
  {
    id: 8,
    title: "Developers Embrace Next.js for High-Performance Web Apps"
  },
  {
    id: 9,
    title: "Remote Work Culture Redefines Global Hiring Standards"
  },
  {
    id: 10,
    title: "Young Entrepreneurs Build SaaS Startups Without Coding Skills"
  }
];

const BreakingNews = () => {
    return (
        <div className='p-3 bg-base-300 flex container mx-auto'>
            <button className='btn bg-[#D72050] text-white'>Latest</button>
            <Marquee pauseOnHover={true}>
                {headlines.map(news=><span key={news.id}>| {news.title} | </span>)}

            </Marquee>
        </div>
    );
};

export default BreakingNews;