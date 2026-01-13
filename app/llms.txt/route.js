export async function GET() {
  const name = "Triple Pixels";
  const description = "";
  const posts = [];
  const portfolios = [];
  const location = [];
  
  // TODO: Expand llms.txt
  const content = `# About ${name}  
  ${description}
## Recent Content
Last updated: ${new Date().toISOString().split("T")[0]}
Recent posts: ${posts.map((p) => p.title).join(", ")}
## Tech Stack
- Next.js 15 with App Router
`;
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
