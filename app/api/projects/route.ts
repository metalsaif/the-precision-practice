// D:/the-precision-practice/app/api/projects/route.ts
import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-05-08',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function GET() {
  try {
    const query = '*[_type == "project"]{_id, title, description, coverImage, "slug": slug.current}';
    const projects = await client.fetch(query);
    return NextResponse.json({ projects });
  } catch (error) { // Change this...
    console.error('Failed to fetch projects:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}