/** get betriebsID from url Query */
/** @type {import('./$types').PageLoad} */
export function load({ url }: { url: URL }) {
  const betriebsId = url.searchParams.get('betriebsID');
  return {
    betriebsId: betriebsId || null
  };
}
