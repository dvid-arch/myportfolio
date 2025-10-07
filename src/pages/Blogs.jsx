import { Link, useParams } from "react-router-dom";
import CodeBlock from "../components/Codeblock";
import Nav from "../components/Nav";
import blog from '../data/blog.json';

export function BlogList() {
    return (
        <>
            <Nav />
            <div className="bg-black px-8 py-20 pt-32 min-h-screen">
                <h1 className="text-[32px] mb-8 text-slate-300">All Blogs</h1>
                <div className="grid gap-8">
                    {blog.blogs.map(b => (
                        <div key={b.id} className="bg-slate-800/90 p-6 rounded-md">
                            <h2 className="text-xl font-bold text-slate-200 mb-2">{b.title}</h2>
                            <p className="text-slate-400 mb-2">{b.intro}</p>
                            <Link to={`/blog/${b.id}`} className="text-green-400 hover:underline font-mono">Read More</Link>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export function BlogDetail() {
    const { id } = useParams();
    const blogData = blog.blogs.find(blog => blog.id === parseInt(id));
    if (!blogData) {
        return (
            <>
                <Nav />
                <div className="bg-black px-8 py-20 pt-32 min-h-screen">
                    <h1 className="text-[32px] text-slate-300">Blog not found</h1>
                </div>
            </>
        );
    }
    const { title, author, publishedDate, content, intro } = blogData;
    function highlightKeywords(text, keywords) {
        const regex = new RegExp(`(${keywords.join("|")})`, "gi");
        return text.split(regex).map((part, i) =>
            keywords.some(k => k.toLowerCase() === part.toLowerCase()) ? (
                <span key={i} className="text-green px-1 text-sm text-[#84e296] p-1 rounded-md bg-slate-800/90">
                    {part}
                </span>
            ) : (
                part
            )
        );
    }
    return (
        <>
            <Nav />
            <div className="flex bg-black items-start gap-[32px] px-8 py-20 pt-32">
                <div className="w-full flex-1">
                    <svg width="42" height="36" viewBox="0 0 42 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M40.5 0H24L22.95 0.45L21 2.37L19.05 0.45L18 0H1.5L0 1.5V31.5L1.5 33H17.37L19.95 35.55H22.05L24.63 33H40.5L42 31.5V1.5L40.5 0ZM19.5 30.96L18.96 30.45L18 30H3V3H17.37L19.59 5.22L19.5 30.96ZM39 30H24L22.95 30.45L22.53 30.84V5.1L24.63 3H39V30ZM15 9H6V12H15V9ZM15 21H6V24H15V21ZM6 15H15V18H6V15ZM36 9H27V12H36V9ZM27 15H36V18H27V15ZM27 21H36V24H27V21Z" fill="#84E296"></path></svg>
                </div>
                <div className="text-[#ababab]" style={{ fontFamily: "sans-serif" }}>
                    <div>
                        <h1 className="text-[32px] mb-4 text-slate-300">{title}</h1>
                        <div className="flex md:gap-24 mb-20">
                            <div>
                                <p className="text-slate-400">Written By</p>
                                <h2>{author}</h2>
                            </div>
                            <div>
                                <p className="text-slate-400">Published On</p>
                                <h2>{publishedDate}</h2>
                            </div>
                        </div>
                        <p className="text-slate-500 text-[18px]">{intro}</p>
                        <div>
                            {content.map((n, i) =>
                                n.type === 'paragraph' ? <p key={i} className="text-[18px] mb-4 leading-8 tracking-wider">{highlightKeywords(n.value, n.keywords)}</p>
                                    : n.type === 'code' ? <CodeBlock key={i} code={n.code} language={n.language || "javascript"} />
                                        : n.type === 'heading' ? <h2 key={i} className="text-[24px] font-semibold my-6 text-slate-300">{n.value}</h2> : ''
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Fix: Provide a default export for route compatibility
const Blogs = () => {
    const { id } = useParams();
    return id ? <BlogDetail /> : <BlogList />;
};

export default Blogs;