// app/api/people/route.ts
import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

// This is the secure, server-side client
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-05-08',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function GET() {
  try {
    const query = `*[_type == "person"] | order(name asc)`;
    const people = await client.fetch(query);
    return NextResponse.json({ people });
  } catch (error) {
    console.error('Failed to fetch people:', error);
    return NextResponse.json({ error: 'Failed to fetch people' }, { status: 500 });
  }
}