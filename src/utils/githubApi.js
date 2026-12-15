const OWNER = 'enhpi';
const REPO = 'Crescendo';
const FILE_PATH = 'public/articles.json';
const API_URL = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`;

function toBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => {
        bin += String.fromCharCode(b);
    });
    return btoa(bin);
}

export async function commitArticlesToGitHub(articles, token, message) {
    const headers = {
        Authorization: `Bearer ${token.trim()}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json'
    };

    const getRes = await fetch(API_URL, { headers });
    if (!getRes.ok) {
        throw new Error('Invalid GitHub token or unable to read repository.');
    }
    const { sha } = await getRes.json();

    const putRes = await fetch(API_URL, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
            message,
            content: toBase64(JSON.stringify(articles, null, 2)),
            sha
        })
    });

    if (!putRes.ok) {
        const err = await putRes.json().catch(() => ({}));
        throw new Error(err.message || 'GitHub commit failed.');
    }
}