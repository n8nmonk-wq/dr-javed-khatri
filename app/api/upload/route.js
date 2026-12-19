import { handleUpload } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { limited } from '@/lib/api';

// Issues short-lived upload tokens. Admins may upload images;
// visitors may only upload one PDF CV for a job application.
export async function POST(req) {
  const body = await req.json();
  try {
    const res = await handleUpload({
      body, request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (clientPayload === 'resume') {
          if (limited(req, 'cv', 5)) throw new Error('Too many uploads');
          return { allowedContentTypes: ['application/pdf'], maximumSizeInBytes: 5 * 1024 * 1024, addRandomSuffix: true };
        }
        if (!(await isAdmin())) throw new Error('Not signed in');
        return { allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'], maximumSizeInBytes: 20 * 1024 * 1024, addRandomSuffix: true };
      },
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(res);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
