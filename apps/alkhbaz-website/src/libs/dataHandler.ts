export const loadDataJson = async <T extends Array<any> = Array<any>>(
  paths: Array<string>,
): Promise<{ [K in keyof T]: T[K] | undefined }> => {
  //https://nextjs.org/docs/app/api-reference/functions/fetch
  const results = await Promise.all(
    paths.map(async (path) => {
      try {
        const response = await fetch(`${process.env.API_BASE_URL}/assets/website/data/${path}`, {
          cache: 'force-cache',
          next: { tags: ['assets', 'website', 'data', path] },
        });

        if (!response.ok) {
          console.error(`Failed to fetch ${path}: ${response.statusText}`);
          return undefined;
        }

        return await response
          .blob()
          .then((blob) => blob.text().then((text) => JSON.parse(text) as T));
      } catch (error) {
        console.error(`Error fetching ${path}:`, error);
        return undefined;
      }
    }),
  );

  return results as { [K in keyof T]: T[K] | undefined };
};

// Usage - TypeScript knows each element might be undefined
//const [t, g] = await loadDataJson<[User[], Settings]>(['t', 'g']);
// t: User[] | undefined
// g: Settings | undefined
