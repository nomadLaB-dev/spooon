import React, { useState } from 'react';
import { Search, Plus, Trash2, Edit, Eye, Upload, User, LogOut, FileText, Settings, Building, Building2, Home, Briefcase, BarChart2, CheckSquare, Users } from 'lucide-react';

// --- Reusable UI Components ---
const FormGroup = ({ label, children }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
    {children}
  </div>
);

const Input = (props) => (
  <input className="w-full border-gray-300 border rounded p-2 focus:ring-blue-500 focus:border-blue-500" {...props} />
);

const Select = ({ options, ...props }) => (
  <select className="w-full border-gray-300 border rounded p-2 focus:ring-blue-500 focus:border-blue-500" {...props}>
    {options.map((o, i) => <option key={i} value={o}>{o}</option>)}
  </select>
);

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = "px-4 py-2 rounded font-medium focus:outline-none flex items-center justify-center transition-colors";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-500 text-white hover:bg-gray-600",
    danger: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 bg-white"
  };
  return <button className={`${base} ${variants[variant]} ${className}`} {...props}>{children}</button>;
};

const Table = ({ headers, children }) => (
  <div className="overflow-x-auto bg-white border border-gray-200 rounded-md">
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {children}
      </tbody>
    </table>
  </div>
);

const Badge = ({ children, color = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-gray-100 text-gray-800',
  };
  return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${colors[color]}`}>{children}</span>;
};

// --- Page Components ---

// 1. Login
const LoginScreen = ({ onLogin }) => (
  <div className="flex items-center justify-center min-h-screen bg-slate-100">
    <div className="bg-white p-10 rounded-lg shadow-lg w-96">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight">Spoon!</h1>
        <p className="text-gray-500 text-sm mt-2">採用・人材管理システム</p>
      </div>
      <FormGroup label="メールアドレス">
        <Input type="email" placeholder="admin@example.com" />
      </FormGroup>
      <FormGroup label="パスワード">
        <Input type="password" placeholder="••••••••" />
      </FormGroup>
      <Button onClick={onLogin} className="w-full mt-6 py-3 text-lg">ログイン</Button>
    </div>
  </div>
);

// 2. Account List
const AccountList = ({ setPage }) => (
  <div>
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-gray-800">アカウント管理</h2>
      <Button onClick={() => setPage('accountCreate')}><Plus size={18} className="mr-2" />新規作成</Button>
    </div>
    <Table headers={['状態', '名前', 'メールアドレス', 'ロール', '事業所', 'アクション']}>
      <tr>
        <td className="px-6 py-4"><Badge color="green">有効</Badge></td>
        <td className="px-6 py-4">山田 太郎</td>
        <td className="px-6 py-4">yamada@example.com</td>
        <td className="px-6 py-4">SuperAdmin</td>
        <td className="px-6 py-4">本社</td>
        <td className="px-6 py-4 space-x-3">
          <button className="text-blue-600 hover:text-blue-900 font-medium">編集</button>
          <button className="text-red-600 hover:text-red-900 font-medium">停止</button>
        </td>
      </tr>
      <tr>
        <td className="px-6 py-4"><Badge color="gray">停止中</Badge></td>
        <td className="px-6 py-4">鈴木 一郎</td>
        <td className="px-6 py-4">suzuki@example.com</td>
        <td className="px-6 py-4">User</td>
        <td className="px-6 py-4">新宿支店</td>
        <td className="px-6 py-4 space-x-3">
          <button className="text-blue-600 hover:text-blue-900 font-medium">編集</button>
          <button className="text-gray-600 hover:text-gray-900 font-medium">再開</button>
        </td>
      </tr>
    </Table>
    <div className="mt-6 flex justify-start">
      <Button variant="outline" onClick={() => {}}>戻る</Button>
    </div>
  </div>
);

// 3. Account Create
const AccountCreate = ({ setPage }) => (
  <div className="max-w-2xl bg-white p-6 rounded-lg shadow">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">アカウント作成</h2>
    <div className="space-y-4">
      <FormGroup label="名前"><Input type="text" placeholder="名前を入力" /></FormGroup>
      <FormGroup label="メールアドレス"><Input type="email" placeholder="メールアドレスを入力" /></FormGroup>
      <FormGroup label="ロール">
        <Select options={['選択してください', 'SuperAdmin', 'Admin', 'User']} />
      </FormGroup>
      <FormGroup label="事業所">
        <Select options={['選択してください', '本社', '新宿支店', '大阪支店']} />
      </FormGroup>
      <FormGroup label="パスワード設定"><Input type="password" placeholder="パスワードを入力" /></FormGroup>
    </div>
    <div className="mt-8 flex space-x-4">
      <Button onClick={() => setPage('accountList')}>作成する</Button>
      <Button variant="outline" onClick={() => setPage('accountList')}>戻る</Button>
    </div>
  </div>
);

// 4. Corporate List (Shared for Corporate, Department, Facility)
const BaseInfoList = ({ title, editPage, setPage }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{title}一覧</h2>
        <Button onClick={() => setPage(editPage)}><Plus size={18} className="mr-2" />新規作成</Button>
      </div>
      <div className="bg-white p-4 rounded-md border border-gray-200 mb-6 flex space-x-4">
        <Input type="text" placeholder="検索キーワード..." className="w-64 border-gray-300 border rounded p-2" />
        <Button><Search size={18} className="mr-2" />検索</Button>
      </div>
      <Table headers={['名称', '作成日', '更新日', 'アクション']}>
        <tr>
          <td className="px-6 py-4">テスト株式会社</td>
          <td className="px-6 py-4">2026/10/01</td>
          <td className="px-6 py-4">2026/11/25</td>
          <td className="px-6 py-4 flex space-x-2">
            <Button variant="outline" className="px-2 py-1 text-sm" onClick={() => setPage(editPage)}><Edit size={16} className="mr-1"/>編集</Button>
            <Button variant="outline" className="px-2 py-1 text-sm"><Eye size={16} className="mr-1"/>閲覧</Button>
            <Button variant="danger" className="px-2 py-1 text-sm" onClick={() => setShowConfirm(true)}><Trash2 size={16} className="mr-1"/>削除</Button>
          </td>
        </tr>
      </Table>
      <div className="mt-6 flex justify-start">
        <Button variant="outline">戻る</Button>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96">
            <h3 className="text-lg font-bold mb-4">確認</h3>
            <p className="mb-6 text-gray-600">本当に削除しますか？この操作は取り消せません。</p>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowConfirm(false)}>キャンセル</Button>
              <Button variant="danger" onClick={() => setShowConfirm(false)}>削除する</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 5. Corporate Edit (Shared for Corporate, Department, Facility)
const BaseInfoEdit = ({ title, listPage, setPage }) => (
  <div className="bg-white p-6 rounded-lg shadow">
    <div className="flex justify-between items-center mb-6 border-b pb-4">
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      <div className="space-x-2 flex">
        <Button variant="outline" onClick={() => {}}><Edit size={18} className="mr-2"/>編集</Button>
        <Button onClick={() => setPage(listPage)}>保存</Button>
        <Button variant="outline" onClick={() => setPage(listPage)}>戻る</Button>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
      <FormGroup label="名称"><Input type="text" defaultValue="テスト株式会社" /></FormGroup>
      <FormGroup label="名称（カナ）"><Input type="text" defaultValue="テストカブシキガイシャ" /></FormGroup>
      
      <div className="col-span-2">
        <label className="block text-sm font-semibold text-gray-700 mb-1">郵便番号</label>
        <div className="flex space-x-2 w-1/3">
          <Input type="text" placeholder="1234567" />
          <Button variant="outline">検索</Button>
        </div>
      </div>
      
      <div className="col-span-2"><FormGroup label="住所"><Input type="text" placeholder="東京都..." /></FormGroup></div>
      
      <FormGroup label="invoice番号"><Input type="text" /></FormGroup>
      <FormGroup label="法人番号"><Input type="text" /></FormGroup>
      <FormGroup label="電話番号"><Input type="tel" /></FormGroup>
      <FormGroup label="FAX番号"><Input type="tel" /></FormGroup>
      <FormGroup label="メールアドレス"><Input type="email" /></FormGroup>
      <FormGroup label="代表者氏名"><Input type="text" /></FormGroup>
      <FormGroup label="代表者氏名（カナ）"><Input type="text" /></FormGroup>
      <FormGroup label="代表者役職名"><Input type="text" /></FormGroup>
      <div className="col-span-2">
        <FormGroup label="備考">
          <textarea className="w-full border-gray-300 border rounded p-2 focus:ring-blue-500 focus:border-blue-500 h-24"></textarea>
        </FormGroup>
      </div>
    </div>
  </div>
);

// 6. Master Management
const MasterManagement = ({ setPage }) => {
  const [activeTab, setActiveTab] = useState('employment');
  const tabs = [
    { id: 'employment', label: '雇用形態' },
    { id: 'jobType', label: '職種' },
    { id: 'media', label: '媒体' },
    { id: 'service', label: 'サービス種別' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">マスタ管理</h2>
      <div className="flex border-b border-gray-300 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-semibold text-sm focus:outline-none transition-colors ${
              activeTab === tab.id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="mb-4 flex justify-between items-center">
        <div className="flex space-x-2">
          <Input type="text" placeholder="検索..." className="w-48 border-gray-300 border rounded p-2" />
          <Button><Search size={18} className="mr-2"/>検索</Button>
        </div>
        <Button><Plus size={18} className="mr-2"/>新規追加</Button>
      </div>

      <Table headers={['項目名', '使用状態', '並び順', '作成日', '更新日', 'アクション']}>
        <tr>
          <td className="px-6 py-4 font-medium">正社員 (サンプル)</td>
          <td className="px-6 py-4"><Badge color="blue">使用中</Badge></td>
          <td className="px-6 py-4">1</td>
          <td className="px-6 py-4">2026/01/01</td>
          <td className="px-6 py-4">2026/10/10</td>
          <td className="px-6 py-4 flex space-x-2">
            <Button variant="outline" className="px-2 py-1 text-sm"><Edit size={16}/></Button>
            <Button variant="danger" className="px-2 py-1 text-sm"><Trash2 size={16}/></Button>
          </td>
        </tr>
      </Table>
      <div className="mt-6">
        <Button variant="outline" onClick={() => setPage('accountList')}>戻る</Button>
      </div>
    </div>
  );
};

// 7. Job List
const JobList = ({ setPage }) => (
  <div>
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-gray-800">求人一覧</h2>
      <Button onClick={() => setPage('jobCreate')}><Plus size={18} className="mr-2" />新規求人作成</Button>
    </div>
    <div className="bg-white p-4 rounded-md border border-gray-200 mb-6 flex space-x-4">
      <Input type="text" placeholder="求人タイトルで検索..." className="w-64 border-gray-300 border rounded p-2" />
      <Button><Search size={18} className="mr-2" />検索</Button>
    </div>
    <Table headers={['求人タイトル', '作成日', '更新日', 'アクション']}>
      <tr>
        <td className="px-6 py-4">介護スタッフ募集（正社員）</td>
        <td className="px-6 py-4">2026/11/01</td>
        <td className="px-6 py-4">2026/11/20</td>
        <td className="px-6 py-4 flex space-x-2">
          <Button variant="outline" className="px-2 py-1 text-sm" onClick={() => setPage('jobCreate')}><Edit size={16} className="mr-1"/>編集</Button>
          <Button variant="outline" className="px-2 py-1 text-sm" onClick={() => setPage('jobRead')}><Eye size={16} className="mr-1"/>詳細</Button>
          <Button variant="danger" className="px-2 py-1 text-sm"><Trash2 size={16} className="mr-1"/>削除</Button>
        </td>
      </tr>
    </Table>
    <div className="mt-6 flex justify-start">
      <Button variant="outline">戻る</Button>
    </div>
  </div>
);

// 8. Job Create (Edit)
const JobCreate = ({ setPage }) => (
  <div className="bg-white p-6 rounded-lg shadow max-w-4xl mx-auto">
    <div className="flex justify-between items-center border-b pb-4 mb-6">
      <h2 className="text-2xl font-bold text-gray-800">求人公開 (作成・編集)</h2>
      <div className="flex space-x-3">
        <label className="flex items-center space-x-2 bg-gray-100 p-2 rounded cursor-pointer">
          <input type="radio" name="status" defaultChecked className="form-radio text-blue-600" />
          <span>公開</span>
        </label>
        <label className="flex items-center space-x-2 bg-gray-100 p-2 rounded cursor-pointer">
          <input type="radio" name="status" className="form-radio text-blue-600" />
          <span>未公開</span>
        </label>
      </div>
    </div>

    <div className="space-y-6">
      <FormGroup label="求人タイトル"><Input type="text" placeholder="例: 介護スタッフ募集" /></FormGroup>
      <FormGroup label="詳細"><textarea className="w-full border-gray-300 border rounded p-2 h-24"></textarea></FormGroup>
      
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">給与形態</label>
          <div className="flex space-x-4 mb-2">
            <label><input type="radio" name="salaryType" /> 月給</label>
            <label><input type="radio" name="salaryType" /> 日給</label>
            <label><input type="radio" name="salaryType" defaultChecked /> 時給</label>
          </div>
          <div className="flex items-center space-x-2">
            <Input type="number" placeholder="金額" className="w-1/2" /> <span>円</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">雇用形態</label>
          <div className="flex space-x-4 flex-wrap gap-y-2">
            <label><input type="radio" name="empType" defaultChecked/> 正社員</label>
            <label><input type="radio" name="empType" /> パート</label>
            <label><input type="radio" name="empType" /> 派遣</label>
            <label><input type="radio" name="empType" /> 業務委託</label>
          </div>
        </div>
      </div>
      
      <FormGroup label="給与の備考"><Input type="text" /></FormGroup>
      <FormGroup label="勤務時間"><Input type="text" /></FormGroup>
      <FormGroup label="休日"><Input type="text" /></FormGroup>
      <FormGroup label="長期休暇・特別休暇"><Input type="text" /></FormGroup>
      <FormGroup label="教育体制・研修"><textarea className="w-full border-gray-300 border rounded p-2 h-16"></textarea></FormGroup>
      <FormGroup label="試用・研修期間"><Input type="text" /></FormGroup>
      <FormGroup label="仕事内容"><textarea className="w-full border-gray-300 border rounded p-2 h-24"></textarea></FormGroup>
      <FormGroup label="応募要項"><textarea className="w-full border-gray-300 border rounded p-2 h-20"></textarea></FormGroup>
      <FormGroup label="歓迎要件"><textarea className="w-full border-gray-300 border rounded p-2 h-20"></textarea></FormGroup>
      <FormGroup label="選考プロセス"><textarea className="w-full border-gray-300 border rounded p-2 h-20"></textarea></FormGroup>
      <FormGroup label="年齢要項"><Input type="text" /></FormGroup>
      
      <FormGroup label="写真登録">
        <div className="border-2 border-dashed border-gray-300 rounded p-6 text-center bg-gray-50 flex flex-col items-center">
          <Upload className="text-gray-400 mb-2" size={32} />
          <p className="text-sm text-gray-500 mb-4">クリックまたはドラッグ＆ドロップでアップロード</p>
          <Button variant="outline">ファイルを選択</Button>
        </div>
      </FormGroup>
    </div>

    <div className="mt-8 flex justify-end space-x-4 border-t pt-4">
      <Button variant="outline" onClick={() => setPage('jobList')}>戻る</Button>
      <Button variant="secondary">一時保存</Button>
      <Button onClick={() => setPage('jobList')}>公開する</Button>
    </div>
  </div>
);

// 9. Job Read
const JobRead = ({ setPage }) => (
  <div className="bg-white p-6 rounded-lg shadow max-w-4xl mx-auto">
    <div className="flex justify-between items-center border-b pb-4 mb-6">
      <h2 className="text-2xl font-bold text-gray-800">求人詳細 (Read Only)</h2>
      <Button variant="outline" onClick={() => setPage('jobList')}>戻る</Button>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
      <div className="col-span-2 border-b pb-2"><span className="font-bold text-gray-500 block">求人タイトル</span><span className="text-lg">介護スタッフ募集（正社員）</span></div>
      <div><span className="font-bold text-gray-500 block">掲載日</span>2026/11/01</div>
      <div><span className="font-bold text-gray-500 block">更新日</span>2026/11/20</div>
      <div><span className="font-bold text-gray-500 block">事業所名</span>新宿支店</div>
      <div><span className="font-bold text-gray-500 block">給与形態</span>時給 1,500円</div>
      <div><span className="font-bold text-gray-500 block">雇用形態</span>正社員</div>
      <div className="col-span-2"><span className="font-bold text-gray-500 block">求人の特徴</span>未経験歓迎、交通費支給</div>
      <div className="col-span-2"><span className="font-bold text-gray-500 block">仕事内容</span>施設内での介護業務全般をお任せします。</div>
      <div className="col-span-2"><span className="font-bold text-gray-500 block">応募要件</span>特になし</div>
      <div className="col-span-2">
        <span className="font-bold text-gray-500 block mb-2">写真</span>
        <div className="w-48 h-32 bg-gray-200 rounded flex items-center justify-center text-gray-400">No Image</div>
      </div>
      <div className="col-span-2 mt-4 bg-gray-50 p-4 rounded border">
        <h3 className="font-bold text-md mb-2">事業所情報</h3>
        <p><strong>事業所名:</strong> 新宿支店</p>
        <p><strong>住所:</strong> 東京都新宿区...</p>
        <p><strong>アクセス方法:</strong> 新宿駅から徒歩5分</p>
      </div>
    </div>
    <div className="mt-6">
      <Button variant="outline" onClick={() => setPage('jobList')}>戻る</Button>
    </div>
  </div>
);

// 10. Job Summary
const JobSummary = ({ setPage }) => (
  <div>
    <h2 className="text-2xl font-bold text-gray-800 mb-6">求人サマリ</h2>
    <Table headers={['状態', '求人名', '求人媒体名', '作成日', '更新日', 'アクション']}>
      <tr>
        <td className="px-6 py-4"><Badge color="blue">公開中</Badge></td>
        <td className="px-6 py-4">介護スタッフ募集</td>
        <td className="px-6 py-4">Indeed, 求人ボックス</td>
        <td className="px-6 py-4">2026/10/10</td>
        <td className="px-6 py-4">2026/11/20</td>
        <td className="px-6 py-4 space-x-2">
          <Button variant="outline" className="px-2 py-1 text-sm"><Edit size={16}/></Button>
          <Button variant="danger" className="px-2 py-1 text-sm">停止</Button>
        </td>
      </tr>
    </Table>
    <div className="mt-6">
      <Button variant="outline" onClick={() => setPage('jobList')}>戻る</Button>
    </div>
  </div>
);

// 11. HR Summary (人事サマリ＆人材データ)
const HRSummary = ({ setPage }) => (
  <div className="space-y-8">
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold text-gray-800 mb-4">人事情報のサマリ</h2>
      <div className="flex items-center space-x-6 mb-6">
        <div className="w-1/3">
          <label className="block text-sm font-semibold text-gray-700 mb-1">対象施設</label>
          <Select options={['全施設', '本社', '新宿支店', '大阪支店']} />
        </div>
        <div className="flex space-x-8 mt-6">
          <div className="text-center"><p className="text-sm text-gray-500">従業員数</p><p className="text-2xl font-bold">120名</p></div>
          <div className="text-center"><p className="text-sm text-gray-500">必要従業員数</p><p className="text-2xl font-bold">135名</p></div>
          <div className="text-center"><p className="text-sm text-red-500">不足従業員数</p><p className="text-2xl font-bold text-red-600">15名</p></div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300 text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2"></th>
              <th className="border border-gray-300 px-4 py-2 font-semibold">施設長</th>
              <th className="border border-gray-300 px-4 py-2 font-semibold">生活相談員</th>
              <th className="border border-gray-300 px-4 py-2 font-semibold">ケアマネジャー</th>
              <th className="border border-gray-300 px-4 py-2 font-semibold">介護福祉士</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold bg-gray-50 text-left">必要数</td>
              <td className="border border-gray-300 px-4 py-2">5</td>
              <td className="border border-gray-300 px-4 py-2">10</td>
              <td className="border border-gray-300 px-4 py-2">10</td>
              <td className="border border-gray-300 px-4 py-2">110</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold bg-gray-50 text-left">現状</td>
              <td className="border border-gray-300 px-4 py-2">5</td>
              <td className="border border-gray-300 px-4 py-2">8</td>
              <td className="border border-gray-300 px-4 py-2">9</td>
              <td className="border border-gray-300 px-4 py-2">98</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold bg-red-50 text-left text-red-600">不足</td>
              <td className="border border-gray-300 px-4 py-2">0</td>
              <td className="border border-gray-300 px-4 py-2 text-red-600">2</td>
              <td className="border border-gray-300 px-4 py-2 text-red-600">1</td>
              <td className="border border-gray-300 px-4 py-2 text-red-600">12</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">人材データ管理一覧</h2>
        <Button><Plus size={18} className="mr-2"/>新規登録</Button>
      </div>
      <div className="flex space-x-2 mb-4">
        <Input type="text" placeholder="氏名で検索..." className="w-64 border-gray-300 border rounded p-2" />
        <Button><Search size={18}/>検索</Button>
      </div>
      <Table headers={['人材名', '役職', '作成日', '更新日', 'アクション']}>
        <tr>
          <td className="px-6 py-4">佐藤 花子</td>
          <td className="px-6 py-4">介護福祉士</td>
          <td className="px-6 py-4">2026/04/01</td>
          <td className="px-6 py-4">2026/11/01</td>
          <td className="px-6 py-4 flex space-x-2">
            <Button variant="outline" className="px-2 py-1 text-sm"><Edit size={16}/></Button>
            <Button variant="outline" className="px-2 py-1 text-sm"><Eye size={16}/></Button>
            <Button variant="danger" className="px-2 py-1 text-sm"><Trash2 size={16}/></Button>
          </td>
        </tr>
      </Table>
    </div>
  </div>
);

// 12. Progress List (採用進捗)
const ProgressList = ({ setPage }) => (
  <div>
    <h2 className="text-2xl font-bold text-gray-800 mb-6">採用進捗管理一覧</h2>
    <div className="flex space-x-4 mb-6">
      <div className="bg-white p-4 rounded shadow flex-1 text-center border-l-4 border-blue-500">
        <p className="text-gray-500 text-sm">総応募者数</p><p className="text-3xl font-bold">45名</p>
      </div>
      <div className="bg-white p-4 rounded shadow flex-1 text-center border-l-4 border-green-500">
        <p className="text-gray-500 text-sm">採用者数</p><p className="text-3xl font-bold">12名</p>
      </div>
    </div>
    
    <div className="flex justify-between mb-4">
      <div className="flex space-x-2">
        <Input type="text" placeholder="検索..." className="w-64 border-gray-300 border rounded p-2" />
        <Button><Search size={18}/></Button>
      </div>
      <Button><Plus size={18} className="mr-2"/>新規追加</Button>
    </div>

    <Table headers={['応募者氏名', '選考状況', '作成日', '更新日', 'アクション']}>
      <tr>
        <td className="px-6 py-4">高橋 健太</td>
        <td className="px-6 py-4"><Badge color="yellow">一次面接</Badge></td>
        <td className="px-6 py-4">2026/11/20</td>
        <td className="px-6 py-4">2026/11/22</td>
        <td className="px-6 py-4 flex space-x-2">
          <Button variant="outline" className="px-2 py-1 text-sm" onClick={() => setPage('progressDetail')}><Edit size={16} className="mr-1"/>詳細・編集</Button>
          <Button variant="danger" className="px-2 py-1 text-sm"><Trash2 size={16}/></Button>
        </td>
      </tr>
      <tr>
        <td className="px-6 py-4">伊藤 美咲</td>
        <td className="px-6 py-4"><Badge color="green">内定</Badge></td>
        <td className="px-6 py-4">2026/11/10</td>
        <td className="px-6 py-4">2026/11/25</td>
        <td className="px-6 py-4 flex space-x-2">
          <Button variant="outline" className="px-2 py-1 text-sm" onClick={() => setPage('progressDetail')}><Edit size={16} className="mr-1"/>詳細・編集</Button>
          <Button variant="danger" className="px-2 py-1 text-sm"><Trash2 size={16}/></Button>
        </td>
      </tr>
    </Table>
    <div className="mt-6">
      <Button variant="outline">戻る</Button>
    </div>
  </div>
);

// 13. Progress Detail
const ProgressDetail = ({ setPage }) => (
  <div className="bg-white p-6 rounded-lg shadow max-w-2xl">
    <div className="flex justify-between items-center border-b pb-4 mb-6">
      <h2 className="text-2xl font-bold text-gray-800">採用情報 (詳細・編集)</h2>
      <Button variant="outline"><Edit size={18} className="mr-2"/>編集を保存</Button>
    </div>
    
    <div className="space-y-4">
      <FormGroup label="応募者氏名"><Input type="text" defaultValue="高橋 健太" /></FormGroup>
      <FormGroup label="求人ID"><Input type="text" defaultValue="JOB-2026-001" /></FormGroup>
      <FormGroup label="履歴書">
        <div className="flex items-center space-x-2">
          <Button variant="outline"><Upload size={18} className="mr-2"/>ファイルを選択</Button>
          <span className="text-sm text-gray-500">takahashi_resume.pdf</span>
        </div>
      </FormGroup>
      <FormGroup label="応募日"><Input type="date" defaultValue="2026-11-20" /></FormGroup>
      <FormGroup label="選考状況">
        <Select options={['書類選考', '一次面接', '二次面接', '最終面接', '内定', '不採用']} />
      </FormGroup>
      <FormGroup label="選考結果"><textarea className="w-full border rounded p-2 h-20" placeholder="面接のフィードバック等"></textarea></FormGroup>
    </div>

    <div className="mt-8">
      <Button variant="outline" onClick={() => setPage('progressList')}>戻る</Button>
    </div>
  </div>
);

// 14. Consent (応募者の同意)
const Consent = ({ setPage }) => (
  <div className="bg-white p-8 rounded-lg shadow max-w-3xl mx-auto mt-10">
    <h2 className="text-2xl font-bold text-center mb-6">個人情報の取り扱いについて</h2>
    <div className="h-64 overflow-y-auto border p-4 bg-gray-50 text-sm text-gray-700 mb-6">
      <p>第1条（個人情報の利用目的）...</p>
      <br/>
      <p>当社は、取得した個人情報を以下の目的で利用します。</p>
      <ul className="list-disc pl-5 mt-2">
        <li>採用選考のため</li>
        <li>応募者への連絡のため</li>
        <li>採用後の人事管理のため</li>
      </ul>
      {/* dummy long text */}
      <br/><p>...</p><br/><p>...</p><br/><p>...</p>
    </div>
    <div className="flex items-center justify-center mb-8">
      <label className="flex items-center space-x-2 cursor-pointer">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600 rounded border-gray-300" />
        <span className="font-bold text-gray-800">個人情報の取り扱いについて同意します。</span>
      </label>
    </div>
    <div className="flex justify-center space-x-4">
      <Button variant="outline" onClick={() => setPage('accountList')}>戻る</Button>
      <Button className="px-8" onClick={() => alert('同意しました（モック動作）')}>同意して進む</Button>
    </div>
  </div>
);


// --- Main Application ---
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('accountList');

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  // Sidebar menu items
  const menuItems = [
    { id: 'accountList', label: 'アカウント管理', icon: <Users size={18} /> },
    { id: 'corporateList', label: '法人基本情報', icon: <Building size={18} /> },
    { id: 'departmentList', label: '事業部基本情報', icon: <Building2 size={18} /> },
    { id: 'facilityList', label: '施設基本情報', icon: <Home size={18} /> },
    { id: 'master', label: 'マスタ管理', icon: <Settings size={18} /> },
    { id: 'jobList', label: '求人一覧', icon: <Briefcase size={18} /> },
    { id: 'jobSummary', label: '求人サマリ', icon: <FileText size={18} /> },
    { id: 'consent', label: '応募者の同意画面', icon: <CheckSquare size={18} /> },
    { id: 'progressList', label: '採用進捗管理', icon: <BarChart2 size={18} /> },
    { id: 'hrSummary', label: '人事サマリ＆人材データ', icon: <Users size={18} /> },
  ];

  // Router logic mock
  const renderPage = () => {
    switch (activePage) {
      case 'accountList': return <AccountList setPage={setActivePage} />;
      case 'accountCreate': return <AccountCreate setPage={setActivePage} />;
      
      // Mapped to generic list/edit for Corporate structures
      case 'corporateList': return <BaseInfoList title="法人基本情報" editPage="corporateEdit" setPage={setActivePage} />;
      case 'corporateEdit': return <BaseInfoEdit title="法人基本情報" listPage="corporateList" setPage={setActivePage} />;
      case 'departmentList': return <BaseInfoList title="事業部基本情報" editPage="departmentEdit" setPage={setActivePage} />;
      case 'departmentEdit': return <BaseInfoEdit title="事業部基本情報" listPage="departmentList" setPage={setActivePage} />;
      case 'facilityList': return <BaseInfoList title="施設基本情報" editPage="facilityEdit" setPage={setActivePage} />;
      case 'facilityEdit': return <BaseInfoEdit title="施設基本情報" listPage="facilityList" setPage={setActivePage} />;
      
      case 'master': return <MasterManagement setPage={setActivePage} />;
      case 'jobList': return <JobList setPage={setActivePage} />;
      case 'jobSummary': return <JobSummary setPage={setActivePage} />;
      case 'jobCreate': return <JobCreate setPage={setActivePage} />;
      case 'jobRead': return <JobRead setPage={setActivePage} />;
      case 'progressList': return <ProgressList setPage={setActivePage} />;
      case 'progressDetail': return <ProgressDetail setPage={setActivePage} />;
      case 'hrSummary': return <HRSummary setPage={setActivePage} />;
      case 'consent': return <Consent setPage={setActivePage} />;
      
      default: return <AccountList setPage={setActivePage} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-gray-800 overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-10">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-extrabold tracking-wider text-blue-400">Spoon!</h1>
          <p className="text-xs text-slate-400 mt-1">SuperAdmin / 管理者</p>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                    activePage.includes(item.id.replace('List', '')) || activePage === item.id
                      ? 'bg-blue-600 text-white border-r-4 border-blue-400'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-slate-700 p-2 rounded-full"><User size={20} /></div>
              <span className="text-sm font-semibold truncate">山田 太郎</span>
            </div>
            <button onClick={() => setIsLoggedIn(false)} className="text-slate-400 hover:text-white transition-colors" title="ログアウト">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Mock (Optional, for visual balance) */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-8 justify-end">
           <span className="text-sm text-gray-500">最終ログイン: 2026/11/25 10:00</span>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-8">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}