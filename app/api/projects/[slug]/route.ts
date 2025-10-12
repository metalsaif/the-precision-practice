// app/api/projects/[slug]/route.ts
import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

const client = createClient({
  // THIS IS THE CORRECTED VARIABLE NAME
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, 
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-05-08',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> } 
) {
  try {
    const { slug } = await params;
    
    const query = `*[_type == "project" && slug.current == $slug][0]`;
    const project = await client.fetch(query, { slug });

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch (error) {
    console.error('Error fetching single project:', error);
    return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 });
  }
}