import React from 'react';
import { FiBook, FiExternalLink } from 'react-icons/fi'; // Importing icons
import blog from '../data/blog.json';

// Article data stored in an array for easy mapping
const articlesData = blog.blogs.map(({ title, intro, id }) => ({
  title,
  description: intro,
  link: `/blogs/${id}`, // Assuming each blog has a unique ID for linking
}));

const Articles = () => {
  return (
    <section className=" ">
      {/* --- Header --- */}
      <div className='flex gap-4 font-sans py-20 px-8'>
        <span className="text-purple-400 text-4xl font-mono  hidden md:block">04.</span>

        <div>

          <div className="flex justify-between items-center mb-10">
            <h2 className="text-slate-100 text-2xl md:text-3xl font-bold flex gap-2 items-start">
              <span className="text-purple-400 text-4xl font-mono  md:hidden">04.</span>
              Skill Up With Great Articles
            </h2>
            <a href="#blog" className="text-green-600 font-mono hidden sm:block hover:text-green-300 transition-colors duration-300">
              Go to Blog
            </a>
          </div>

          {/* --- Articles Grid --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articlesData.map((article, index) => (
              <div
                key={index}
                className="group bg-slate-800/90 p-8 rounded-md flex flex-col cursor-pointer
                       transform hover:-translate-y-2 transition-transform duration-300"
                onClick={() => window.open(article.link, "_blank")}
              >
                {/* -- Card Top -- */}
                <div className="flex justify-between items-center mb-6">
                  <FiBook className="text-slate-100 text-4xl" />
                  <a href={article.link} target="_blank" rel="noopener noreferrer" aria-label={`Read more about ${article.title}`}>
                    <FiExternalLink className="text-slate-200 text-2xl hover:text-green transition-colors duration-300" />
                  </a>
                </div>

                {/* -- Card Body -- */}
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-slate-200 mb-4 group-hover:text-green transition-colors duration-300">
                    {article.title}
                  </h3>
                  <p className="text-slate-300 text-base leading-relaxed">
                    {article.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Articles;