import { Suspense } from 'react';
import { createClient } from '../_lib/supabase/server';
import { JOB_PUBLISH_STATUS_LABELS } from '../_lib/labels';

// 1. ページの外枠（ここは async にせず、すぐ表示できる見出しと Suspense だけ置く）
export default function DbTestPage() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">ローカルDB 接続テスト</h1>

      <Suspense fallback={<p className="text-gray-500">データを読み込み中...</p>}>
        <DbTestContent />
      </Suspense>
    </div>
  );
}

// 2. DBからデータを取得して表示する中身（async コンポーネント）
async function DbTestContent() {
  const supabase = await createClient();

  // 2つのテーブルを並列で取得すると待ち時間が短くなる
  const [
    { data: companies, error: compError },
    { data: jobs, error: jobError },
  ] = await Promise.all([
    supabase
      .from('companies')
      .select('id, name, address, tel')
      .order('created_at', { ascending: true }),
    supabase
      .from('job_postings')
      .select('id, title, publish_status')
      .order('created_at', { ascending: true }),
  ]);

  if (compError || jobError) {
    return (
      <div className="text-red-600">
        エラー: {compError?.message || jobError?.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-lg font-semibold mb-2">法人一覧（companies）</h2>
        <ul className="list-disc pl-6 space-y-1">
          {companies?.map((c) => (
            <li key={c.id}>
              {c.name}（{c.address} / {c.tel}）
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">求人一覧（job_postings）</h2>
        <ul className="list-disc pl-6 space-y-1">
          {jobs?.map((j) => (
            <li key={j.id}>
              {j.title} — [{JOB_PUBLISH_STATUS_LABELS[j.publish_status]}]
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}