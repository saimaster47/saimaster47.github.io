import fs from 'node:fs';

const filePath = process.argv[2] ?? 'repos.json';
const raw = fs.readFileSync(filePath, 'utf8');
const data = JSON.parse(raw);

if (!Array.isArray(data)) {
  throw new Error(`${filePath} must contain a JSON array`);
}

for (const [idx, repo] of data.entries()) {
  if (typeof repo?.name !== 'string' || repo.name.trim() === '') {
    throw new Error(`Entry ${idx} missing valid name`);
  }
  if (typeof repo.html_url !== 'string' || !repo.html_url.startsWith('https://')) {
    throw new Error(`Repo "${repo.name}" has invalid html_url`);
  }
  if (repo.homepage && !String(repo.homepage).startsWith('https://')) {
    throw new Error(`Repo "${repo.name}" has non-HTTPS homepage: ${repo.homepage}`);
  }
  if (typeof repo.stargazers_count !== 'number' || Number.isNaN(repo.stargazers_count)) {
    throw new Error(`Repo "${repo.name}" has invalid stargazers_count`);
  }
  if (!Array.isArray(repo.topics)) {
    throw new Error(`Repo "${repo.name}" topics must be an array`);
  }
  if (repo.pushed_at && Number.isNaN(Date.parse(repo.pushed_at))) {
    throw new Error(`Repo "${repo.name}" has invalid pushed_at date`);
  }
}

console.log(`OK: ${filePath} validated (${data.length} repos).`);