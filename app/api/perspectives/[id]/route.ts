import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';
import type { Perspective } from '@/types';

type RouteParams = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const db = getDB();

  const existing = db
    .prepare('SELECT * FROM perspectives WHERE id = ?')
    .get(id) as Perspective | undefined;

  if (!existing) {
    return NextResponse.json({ error: '해당 관점을 찾을 수 없습니다.' }, { status: 404 });
  }

  const body = await request.json();
  const updates: Record<string, string | number> = {};

  if (body.name !== undefined) {
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name) {
      return NextResponse.json({ error: '이름은 비워둘 수 없습니다.' }, { status: 400 });
    }
    updates.name = name;
  }

  if (body.description !== undefined) {
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    if (!description) {
      return NextResponse.json({ error: '설명은 비워둘 수 없습니다.' }, { status: 400 });
    }
    updates.description = description;
  }

  if (body.guideline !== undefined) {
    const guideline = typeof body.guideline === 'string' ? body.guideline.trim() : '';
    if (!guideline) {
      return NextResponse.json({ error: '지침은 비워둘 수 없습니다.' }, { status: 400 });
    }
    updates.guideline = guideline;
  }

  if (body.is_active !== undefined) {
    updates.is_active = body.is_active ? 1 : 0;
  }

  if (body.sort_order !== undefined) {
    updates.sort_order = Number(body.sort_order);
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(existing);
  }

  const setClause = Object.keys(updates)
    .map((key) => `${key} = ?`)
    .join(', ');
  const values = Object.values(updates);

  db.prepare(
    `UPDATE perspectives SET ${setClause}, updated_at = datetime('now', 'localtime') WHERE id = ?`,
  ).run(...values, id);

  const updated = db
    .prepare('SELECT * FROM perspectives WHERE id = ?')
    .get(id) as Perspective;

  return NextResponse.json(updated);
}
