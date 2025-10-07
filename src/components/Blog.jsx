
import CodeBlock from "./Codeblock";

const BlogPost = () => {
    const blogPostCodeSnippets = [
        {
            language: "javascript",
            code: `
const jsf = require('json-schema-faker');

const schema = {
  "type": "object",
  "required": ["name", "email"],
  "properties": {
    "name": { "type": "string" },
    "email": { "type": "string" }
  }
};

jsf.resolve(schema).then(result => {
  console.dir(result);
});
    `
        },
        {
            language: "python",
            code: `
def greet(name):
    print(f"Hello, {name}!")
    `
        }
    ];

    return (
        <div>
            {blogPostCodeSnippets.map((snippet, idx) => (
                <CodeBlock
                    key={idx}
                    language={snippet.language}
                    code={snippet.code}
                />
            ))}
        </div>
    );
};

export default BlogPost;
