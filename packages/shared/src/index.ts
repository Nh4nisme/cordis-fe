export function createApi(baseUrl: string) {
  return {
    health: async () => {
      const res = await fetch(`${baseUrl}/health`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    },
  };
}