export async function fetchData(url: string): Promise<string> {
    try {
        const res = await fetch(url, { next: { revalidate: 3600 } }); // 1h cache
        if (!res.ok) throw new Error(`Failed to fetch ${url}`);
        return await res.text();
    } catch (err) {
        console.error("Fetch error:", err);
        return "";
    }
}
