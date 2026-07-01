import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
import type { Perspective } from '@/types';

export async function GET() {
  const db = getDB();
  const perspectives = db
    .prepare('SELECT * FROM perspectives ORDER BY sort_order ASC, id ASC')
    .all() as Perspective[];

  return NextResponse.json(perspectives);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const guideline = typeof body.guideline === 'string' ? body.guideline.trim() : '';

  if (!name || !description || !guideline) {
    return NextResponse.json(
      { error: '이름, 설명, 지침은 모두 필수입니다.' },
      { status: 400 },
    );
  }

  const isActive = body.is_active === 0 ? 0 : 1;
  const sortOrder = typeof body.sort_order === 'number' ? body.sort_order : 0;

  const db = getDB();
  const result = db
    .prepare(
      `INSERT INTO perspectives (name, description, guideline, is_active, sort_order)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(name, description, guideline, isActive, sortOrder);

  const created = db
    .prepare('SELECT * FROM perspectives WHERE id = ?')
    .get(result.lastInsertRowid) as Perspective;

  return NextResponse.json(created, { status: 201 });
}
