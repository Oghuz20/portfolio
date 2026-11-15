export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
};

const OWNER = "Oghuz20";
const options = () => ({
  headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
  next: { revalidate: 3600 },
  signal: AbortSignal.timeout(5000),
});

export async function getRepo(repoName: string): Promise<GitHubRepo | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/${OWNER}/${repoName}`, options());
    if (!response.ok) return null;
    const repo = await response.json();
    return typeof repo.full_name === "string" && typeof repo.html_url === "string" ? repo : null;
  } catch {
    return null; // Optional remote metadata must not take down curated project pages.
  }
}

export async function getReposForPortfolio(
  topic = "show-on-portfolio",
  perPage = 30,
): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${OWNER}/repos?per_page=${perPage}&sort=updated`,
      options(),
    );
    if (!response.ok) return [];
    const repos = await response.json();
    if (!Array.isArray(repos)) return [];
    const recent = repos.slice(0, 12).filter((repo) => typeof repo.name === "string");
    const details = await Promise.all(recent.map((repo) => getRepo(repo.name)));
    return details.filter(
      (repo): repo is GitHubRepo =>
        repo !== null && Array.isArray(repo.topics) && repo.topics.includes(topic),
    );
  } catch {
    return [];
  }
}
