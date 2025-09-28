export async function matchRequest(payload:{ rgb:[number,number,number] }){
  const res = await fetch('/api/match',{
    method:'POST',
    headers:{ 'Content-Type':'application/json' },
    body: JSON.stringify(payload)
  });
  if(!res.ok) throw new Error('Match API failed');
  return res.json();
}
