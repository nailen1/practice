'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { Perspective } from '@/types';

type EditForm = {
  name: string;
  description: string;
  guideline: string;
};

const emptyForm: EditForm = { name: '', description: '', guideline: '' };

export default function GuidelinesPage() {
  const [perspectives, setPerspectives] = useState<Perspective[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<EditForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showNewForm, setShowNewForm] = useState(false);
  const [newForm, setNewForm] = useState<EditForm>(emptyForm);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadPerspectives();
  }, []);

  async function loadPerspectives() {
    setLoading(true);
    const res = await fetch('/api/perspectives');
    const data = await res.json();
    setPerspectives(data);
    setLoading(false);
  }

  function startEdit(p: Perspective) {
    setEditingId(p.id);
    setEditForm({ name: p.name, description: p.description, guideline: p.guideline });
    setError(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm(emptyForm);
    setError(null);
  }

  function isFormValid(form: EditForm) {
    return form.name.trim() !== '' && form.description.trim() !== '' && form.guideline.trim() !== '';
  }

  async function saveEdit(id: number) {
    if (!isFormValid(editForm)) {
      setError('이름, 설명, 지침은 공백만으로 저장할 수 없습니다.');
      return;
    }
    setSaving(true);
    setError(null);
    const res = await fetch(`/api/perspectives/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm),
    });
    setSaving(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? '저장에 실패했습니다.');
      return;
    }
    setEditingId(null);
    setEditForm(emptyForm);
    await loadPerspectives();
  }

  async function toggleActive(p: Perspective) {
    const res = await fetch(`/api/perspectives/${p.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_active: p.is_active ? 0 : 1 }),
    });
    if (res.ok) {
      await loadPerspectives();
    }
  }

  async function createPerspective() {
    if (!isFormValid(newForm)) {
      setError('이름, 설명, 지침은 공백만으로 저장할 수 없습니다.');
      return;
    }
    setCreating(true);
    setError(null);
    const res = await fetch('/api/perspectives', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newForm),
    });
    setCreating(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? '생성에 실패했습니다.');
      return;
    }
    setNewForm(emptyForm);
    setShowNewForm(false);
    await loadPerspectives();
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-[#0a0a0a] mb-1">지침 관리</h1>
          <p className="text-sm text-[#555]">
            관점별 심사 지침을 조회하고 수정합니다. 지침을 수정해도 과거 분석 리포트는 영향받지 않습니다.
          </p>
        </div>
        <Button
          onClick={() => {
            setShowNewForm((v) => !v);
            setNewForm(emptyForm);
            setError(null);
          }}
        >
          새 관점 추가
        </Button>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      {showNewForm && (
        <Card title="새 관점 추가" className="mb-6">
          <div className="space-y-3">
            <input
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2"
              placeholder="관점 이름"
              value={newForm.name}
              onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
            />
            <input
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2"
              placeholder="관점 설명"
              value={newForm.description}
              onChange={(e) => setNewForm({ ...newForm, description: e.target.value })}
            />
            <textarea
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 min-h-24"
              placeholder="심사 지침 본문"
              value={newForm.guideline}
              onChange={(e) => setNewForm({ ...newForm, guideline: e.target.value })}
            />
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={() => setShowNewForm(false)}>
                취소
              </Button>
              <Button onClick={createPerspective} disabled={creating}>
                {creating ? '저장 중...' : '저장'}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {loading ? (
        <p className="text-sm text-[#999]">불러오는 중...</p>
      ) : (
        <div className="space-y-4">
          {perspectives.map((p) => (
            <Card
              key={p.id}
              className={p.is_active ? undefined : 'opacity-60'}
            >
              {editingId === p.id ? (
                <div className="space-y-3">
                  <input
                    className="w-full text-sm border border-gray-200 rounded-md px-3 py-2"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                  <input
                    className="w-full text-sm border border-gray-200 rounded-md px-3 py-2"
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  />
                  <textarea
                    className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 min-h-32 font-mono"
                    value={editForm.guideline}
                    onChange={(e) => setEditForm({ ...editForm, guideline: e.target.value })}
                  />
                  <div className="flex gap-2 justify-end">
                    <Button variant="ghost" onClick={cancelEdit}>
                      취소
                    </Button>
                    <Button onClick={() => saveEdit(p.id)} disabled={saving}>
                      {saving ? '저장 중...' : '저장'}
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-[#0a0a0a]">{p.name}</h3>
                        {!p.is_active && <Badge color="gray">비활성</Badge>}
                      </div>
                      <p className="text-xs text-[#666] mb-2">{p.description}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button variant="secondary" size="sm" onClick={() => startEdit(p)}>
                        수정
                      </Button>
                      <Button
                        variant={p.is_active ? 'danger' : 'secondary'}
                        size="sm"
                        onClick={() => toggleActive(p)}
                      >
                        {p.is_active ? '비활성화' : '활성화'}
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-[#333] whitespace-pre-wrap bg-[#f9f9f9] rounded-md px-3 py-2 mt-2">
                    {p.guideline}
                  </p>
                  <p className="text-xs text-[#999] mt-2">최종 수정: {p.updated_at}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
