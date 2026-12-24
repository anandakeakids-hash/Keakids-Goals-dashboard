import React, { useState, useMemo, useEffect, useRef } from 'react';
import { exportDayWiseSchoolVisitReport } from './utils/exportExcel';
import { supabase } from './supabaseClient';

const CLOUD_DOC_ID = 'main';

const INITIAL_GOALS = [
  { id: 'GOAL-01', title: 'Human Resource Recruitment', expectedResult: 'Hire and onboard the required employee', finalDeadline: '2026-12-01', status: 'In Progress' },
  { id: 'GOAL-02', title: 'Keakids Operation Checking', expectedResult: 'Execute operation audit and smooth setup', finalDeadline: '2026-11-12', status: 'In Progress' },
  { id: 'GOAL-03', title: 'Published 4 job advertisements on BD Jobs for candidate sourcing.', expectedResult: 'Managed BD Jobs postings for 4 vacancies and monitored candidate applications.', finalDeadline: '2026-12-03', status: 'In Progress' },
  { id: 'GOAL-04', title: 'Payment Gateway', expectedResult: 'Payment checking', finalDeadline: '2026-11-19', status: 'In Progress' },
  { id: 'GOAL-05', title: 'Educational Content Quality Evaluation', expectedResult: 'Review Physics chapter 7 creative questions and model tests', finalDeadline: '2026-11-25', status: 'In Progress' },
  { id: 'GOAL-06', title: 'Task Management Workflow Automation', expectedResult: 'Deploy web-based dashboard replacing manual Excel trackers', finalDeadline: '2026-11-30', status: 'In Progress' },
  { id: 'GOAL-07', title: 'Different Program cost', expectedResult: 'Track daily operational expenses, printing & program costs', finalDeadline: '2026-12-10', status: 'In Progress' },
  { id: 'GOAL-08', title: 'SOE ', expectedResult: 'Improve user sign-up and conversion rate from organic search by 15–20%', finalDeadline: '2027-01-01', status: 'In Progress' },
  { id: 'GOAL-09', title: 'Add in Chat-GPT', expectedResult: 'Targeted AI Referral Traffic,Higher Conversion Rate,Brand Visibility & Recall', finalDeadline: '2027-01-01', status: 'In Progress' },
  { id: 'GOAL-010', title: 'Endorsements', expectedResult: "Students', Parents', Educators'", finalDeadline: '2026-12-31', status: 'In Progress' },
  { id: 'GOAL-011', title: 'School Visit', expectedResult: 'Free Model Test 10 Account ', finalDeadline: '2026-12-31', status: 'In Progress' },
  { id: 'GOAL-012', title: 'Presentation Cantonment School', expectedResult: 'Asst. Mowsumee Chowdhury', finalDeadline: '2026-12-25', status: 'In Progress' }
];

const INITIAL_TASKS = [
  { id: 'T-001', goalId: 'GOAL-01', phase: 'BDJobs Job Posting', task: 'Activate BDJobs subscription', assignedTo: 'Mithun', deadline: '2026-11-05', priority: 'High', status: 'In Progress', progress: 25 },
  { id: 'T-002', goalId: 'GOAL-01', phase: 'BDJobs Job Posting', task: 'Collect official documents from Mithun Sir', assignedTo: 'Mithun', deadline: '2026-11-06', priority: 'High', status: 'Completed', progress: 100 },
  { id: 'T-003', goalId: 'GOAL-01', phase: 'BDJobs Job Posting', task: 'Obtain budget confirmation', assignedTo: 'Finance', deadline: '2026-11-06', priority: 'High', status: 'In Progress', progress: 0 },
  { id: 'T-004', goalId: 'GOAL-01', phase: 'BDJobs Job Posting', task: 'Publish BDJobs job post', assignedTo: 'HR Exec', deadline: '2026-11-07', priority: 'High', status: 'In Progress', progress: 25 },
  { id: 'T-005', goalId: 'GOAL-01', phase: 'Newspaper Advertisement', task: 'Collect quotations from 5 newspapers', assignedTo: 'Media P', deadline: '2026-11-10', priority: 'Medium', status: 'Completed', progress: 100 },
  { id: 'T-006', goalId: 'GOAL-01', phase: 'Newspaper Advertisement', task: 'Calculate advertisement budget and obtain approval', assignedTo: 'HR Lead', deadline: '2026-11-11', priority: 'High', status: 'Completed', progress: 100 },
  { id: 'T-007', goalId: 'GOAL-02', phase: 'Operation Audit', task: 'Go through all operational things', assignedTo: 'Mithun', deadline: '2026-11-12', priority: 'High', status: 'In Progress', progress: 13 },
  { id: 'T-008', goalId: 'GOAL-03', phase: 'Recruitment Ads', task: 'Monitor candidate applications for 4 vacancies', assignedTo: 'HR Exec', deadline: '2026-12-03', priority: 'High', status: 'In Progress', progress: 25 },
  { id: 'T-009', goalId: 'GOAL-04', phase: 'Payment Setup', task: 'Payment gateway integration & SSL checking', assignedTo: 'Tech Lead', deadline: '2026-11-19', priority: 'High', status: 'In Progress', progress: 65 },
  { id: 'T-010', goalId: 'GOAL-05', phase: 'Content QA', task: 'Evaluate Physics chapter 7 creative questions', assignedTo: 'Content Team', deadline: '2026-11-25', priority: 'Medium', status: 'In Progress', progress: 65 },
  { id: 'T-011', goalId: 'GOAL-06', phase: 'System Setup', task: 'Deploy web-based dashboard on Vercel', assignedTo: 'Admin', deadline: '2026-11-30', priority: 'High', status: 'Completed', progress: 100 },
  { id: 'T-022', goalId: 'GOAL-07', phase: 'Printing & Logistics', task: 'Allah dan press', assignedTo: 'Ananda', deadline: '2026-11-15', priority: 'High', status: 'Completed', progress: 100 },
  { id: 'T-025', goalId: 'GOAL-04', phase: 'Bank Transfer details', task: 'Cash Inflows', assignedTo: 'Mithun Sir and Ananda', deadline: '2026-11-16', priority: 'High', status: 'Not Started', progress: 0 },
  { id: 'T-026', goalId: 'GOAL-05', phase: 'Science Subjects Previous Question', task: 'tansen Sir - Text book Collection', assignedTo: 'Ananda', deadline: '2026-11-16', priority: 'High', status: 'In Progress', progress: 50 },
  { id: 'T-027', goalId: 'GOAL-07', phase: 'Sms Provider', task: 'sms purpose', assignedTo: 'Mithun Sir', deadline: '2026-11-15', priority: 'High', status: 'Completed', progress: 100 },
  { id: 'T-028', goalId: 'GOAL-011', phase: 'School List in CTG', task: '50 school List', assignedTo: 'Ananda', deadline: '2026-11-18', priority: 'High', status: 'Not Started', progress: 0 },
  { id: 'T-029', goalId: 'GOAL-09', phase: 'General', task: 'Advertisement on Chat-GPT', assignedTo: 'Mithun Sir', deadline: '2026-11-25', priority: 'High', status: 'Not Started', progress: 0 },
  { id: 'T-030', goalId: 'GOAL-08', phase: 'General', task: 'Optimization', assignedTo: 'Mithun Sir', deadline: '2026-11-25', priority: 'High', status: 'Not Started', progress: 0 },
  { id: 'T-031', goalId: 'GOAL-012', phase: 'General', task: 'Biology ', assignedTo: 'Mithun Sir And Ananda', deadline: '2026-11-22', priority: 'High', status: 'Not Started', progress: 0 }
];

const INITIAL_LOGS = [
  { taskId: 'T-001', day: 1, date: '2026-11-05', notes: 'BDJobs subscription initial fee & conveyance', hours: 4, progress: 25, transport: 200, food: 150, misc: 150 },
  { taskId: 'T-009', day: 1, date: '2026-11-10', notes: 'Payment gateway merchant registration & advance', hours: 6, progress: 65, transport: 300, food: 200, misc: 30000 },
  { taskId: 'T-022', day: 1, date: '2026-11-11', notes: '1000 pcs card-1200+ Official Seal-400\\-', hours: 8, progress: 100, transport: 100, food: 50, misc: 1600 },
  { taskId: 'T-004', day: 1, date: '2026-11-15', notes: 'Sales & Digital Marketing Officer- Milon Vai', hours: 16, progress: 25, transport: 0, food: 0, misc: 4095 },
  { taskId: 'T-006', day: 1, date: '2026-11-15', notes: 'Dainik Azadi- 2"/2" advertisement for 11.15.2026 back page Color', hours: 8, progress: 100, transport: 100, food: 0, misc: 13600 },
  { taskId: 'T-008', day: 1, date: '2026-11-15', notes: '11/15/2026- 16 candidates ', hours: 2, progress: 0, transport: 0, food: 0, misc: 0 },
  { taskId: 'T-008', day: 2, date: '2026-11-15', notes: '11/16/2026-', hours: 0, progress: 0, transport: 0, food: 0, misc: 0 },
  { taskId: 'T-027', day: 1, date: '2026-11-15', notes: 'sms provider person money - 11/15/2026', hours: 0.5, progress: 100, transport: 0, food: 0, misc: 500 },
  { taskId: 'T-010', day: 1, date: '2026-11-15', notes: 'Ananda', hours: 0.5, progress: 65, transport: 0, food: 0, misc: 0 },
  { taskId: 'T-026', day: 1, date: '2026-11-15', notes: 'physics model question scan purpose', hours: 8, progress: 50, transport: 0, food: 0, misc: 400 }
];

const INITIAL_FUNDS = [
  { id: 'F-01', date: '2026-11-15', source: 'Management Operational Fund', category: 'Management Fund', amount: 45000, notes: 'Initial operational budget from Management' }
];

const safeParse = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [goals, setGoals] = useState(() => safeParse('kea_goals_v4', INITIAL_GOALS));
  const [tasks, setTasks] = useState(() => safeParse('kea_tasks_v4', INITIAL_TASKS));
  const [dailyLogs, setDailyLogs] = useState(() => safeParse('kea_logs_v4', INITIAL_LOGS));
  const [funds, setFunds] = useState(() => safeParse('kea_funds_v4', INITIAL_FUNDS));
  const [remarksByTask, setRemarksByTask] = useState(() => safeParse('kea_remarks_v1', {}));

  // Cloud Sync state
  const [syncStatus, setSyncStatus] = useState('local'); // 'local' | 'loading' | 'synced' | 'saving' | 'error'
  const hasLoadedCloudRef = useRef(false);
  const saveTimerRef = useRef(null);

  // Filters
  const [filterGoal, setFilterGoal] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [expenseFilterGoal, setExpenseFilterGoal] = useState('All');

  // 7-Day Operations Selection
  const [opGoalId, setOpGoalId] = useState('GOAL-07');
  const [opTaskId, setOpTaskId] = useState('T-022');

  // Modals & Editing State
  const [modalType, setModalType] = useState(null); // 'goal' | 'task' | 'fund'
  const [editingFundId, setEditingFundId] = useState(null);

  const [newGoal, setNewGoal] = useState({ title: '', expectedResult: '', finalDeadline: '2026-12-15' });
  const [newTask, setNewTask] = useState({ goalId: 'GOAL-01', phase: 'General', task: '', assignedTo: '', deadline: '2026-11-25', priority: 'High' });
  const [fundForm, setFundForm] = useState({ source: '', category: 'Student Collection', amount: '', date: new Date().toISOString().split('T')[0], notes: '' });

  // LocalStorage backup
  useEffect(() => {
    try {
      localStorage.setItem('kea_goals_v4', JSON.stringify(goals));
      localStorage.setItem('kea_tasks_v4', JSON.stringify(tasks));
      localStorage.setItem('kea_logs_v4', JSON.stringify(dailyLogs));
      localStorage.setItem('kea_funds_v4', JSON.stringify(funds));
      localStorage.setItem('kea_remarks_v1', JSON.stringify(remarksByTask));
    } catch {
      // Ignore storage quota errors
    }
  }, [goals, tasks, dailyLogs, funds, remarksByTask]);

  // Initial load from Supabase
  useEffect(() => {
    let cancelled = false;

    async function loadFromCloud() {
      if (!supabase) {
        setSyncStatus('local');
        hasLoadedCloudRef.current = true;
        return;
      }

      setSyncStatus('loading');
      try {
        const { data, error } = await supabase
          .from('dashboard_data')
          .select('content')
          .eq('id', CLOUD_DOC_ID)
          .maybeSingle();

        if (error) throw error;

        if (!cancelled && data?.content && typeof data.content === 'object') {
          const c = data.content;
          if (Array.isArray(c.goals) && c.goals.length) setGoals(c.goals);
          if (Array.isArray(c.tasks) && c.tasks.length) setTasks(c.tasks);
          if (Array.isArray(c.dailyLogs)) setDailyLogs(c.dailyLogs);
          if (Array.isArray(c.funds)) setFunds(c.funds);
          if (c.remarksByTask && typeof c.remarksByTask === 'object') setRemarksByTask(c.remarksByTask);
          setSyncStatus('synced');
        } else if (!cancelled) {
          const payload = { goals, tasks, dailyLogs, funds, remarksByTask };
          const { error: upsertErr } = await supabase
            .from('dashboard_data')
            .upsert({ id: CLOUD_DOC_ID, content: payload, updated_at: new Date().toISOString() });
          setSyncStatus(upsertErr ? 'error' : 'synced');
        }
      } catch {
        if (!cancelled) setSyncStatus('error');
      } finally {
        if (!cancelled) hasLoadedCloudRef.current = true;
      }
    }

    loadFromCloud();
    return () => {
      cancelled = true;
    };
  }, []);

  // Debounced auto-save to Supabase whenever state changes
  useEffect(() => {
    if (!supabase || !hasLoadedCloudRef.current) return;

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSyncStatus('saving');

    saveTimerRef.current = setTimeout(async () => {
      try {
        const payload = { goals, tasks, dailyLogs, funds, remarksByTask };
        const { error } = await supabase
          .from('dashboard_data')
          .upsert({ id: CLOUD_DOC_ID, content: payload, updated_at: new Date().toISOString() });
        setSyncStatus(error ? 'error' : 'synced');
      } catch {
        setSyncStatus('error');
      }
    }, 600);

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [goals, tasks, dailyLogs, funds, remarksByTask]);

  // Calculations
  const getTaskExpense = (taskId) => dailyLogs.filter(l => l.taskId === taskId).reduce((s, l) => s + Number(l.transport || 0) + Number(l.food || 0) + Number(l.misc || 0), 0);
  const getTaskHours = (taskId) => dailyLogs.filter(l => l.taskId === taskId).reduce((s, l) => s + Number(l.hours || 0), 0);
  const getGoalExpense = (goalId) => {
    const tIds = tasks.filter(t => t.goalId === goalId).map(t => t.id);
    return dailyLogs.filter(l => tIds.includes(l.taskId)).reduce((s, l) => s + Number(l.transport || 0) + Number(l.food || 0) + Number(l.misc || 0), 0);
  };
  const getGoalProgress = (goalId) => {
    const gt = tasks.filter(t => t.goalId === goalId);
    if (!gt.length) return 0;
    return Math.round(gt.reduce((s, t) => s + Number(t.progress || 0), 0) / gt.length);
  };

  const totalSystemExpenses = useMemo(() => dailyLogs.reduce((s, l) => s + Number(l.transport || 0) + Number(l.food || 0) + Number(l.misc || 0), 0), [dailyLogs]);
  const totalStudentMoney = useMemo(() => funds.filter(f => f.category === 'Student Collection').reduce((s, f) => s + Number(f.amount || 0), 0), [funds]);
  const totalManagementMoney = useMemo(() => funds.filter(f => f.category === 'Management Fund').reduce((s, f) => s + Number(f.amount || 0), 0), [funds]);
  const totalFundsReceived = totalStudentMoney + totalManagementMoney;
  const netBalance = totalFundsReceived - totalSystemExpenses;

  const overdueCount = useMemo(() => tasks.filter(t => t.status !== 'Completed' && t.deadline < '2026-11-16').length, [tasks]);
  const completedCount = useMemo(() => tasks.filter(t => t.status === 'Completed').length, [tasks]);
  const inProgressCount = useMemo(() => tasks.filter(t => t.status === 'In Progress').length, [tasks]);

  // Filtered tasks for Task Tracker
  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      if (filterGoal !== 'All' && t.goalId !== filterGoal) return false;
      if (filterPriority !== 'All' && t.priority !== filterPriority) return false;
      if (filterStatus !== 'All' && t.status !== filterStatus) return false;
      return true;
    });
  }, [tasks, filterGoal, filterPriority, filterStatus]);

  // Detailed Expense Entries (ONLY entries where total cost > 0) for expense's Area
  const expenseEntries = useMemo(() => {
    return dailyLogs
      .map((log, idx) => {
        const transport = Number(log.transport || 0);
        const food = Number(log.food || 0);
        const misc = Number(log.misc || 0);
        const total = transport + food + misc;
        if (total <= 0) return null;

        const task = tasks.find(t => t.id === log.taskId);
        const goal = goals.find(g => g.id === task?.goalId);

        if (expenseFilterGoal !== 'All' && task?.goalId !== expenseFilterGoal) return null;

        return {
          key: `${log.taskId}-${log.day}-${idx}`,
          date: log.date || '-',
          day: log.day,
          goalId: task?.goalId || '-',
          goalTitle: goal?.title || 'General',
          taskId: log.taskId,
          taskTitle: task?.task || 'Unknown Task',
          owner: task?.assignedTo || '-',
          notes: log.notes || '-',
          transport,
          food,
          misc,
          total
        };
      })
      .filter(Boolean)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [dailyLogs, tasks, goals, expenseFilterGoal]);

  const expenseAreaTotals = useMemo(() => {
    return expenseEntries.reduce(
      (acc, item) => {
        acc.transport += item.transport;
        acc.food += item.food;
        acc.misc += item.misc;
        acc.total += item.total;
        return acc;
      },
      { transport: 0, food: 0, misc: 0, total: 0 }
    );
  }, [expenseEntries]);

  // Day-wise columns (Day 1 to Day 7) + Total Cost + Remarks
  const handleExportFilteredTasks = () => {
    const rowsForExport = filteredTasks.map(t => {
      const taskLogs = dailyLogs.filter(l => l.taskId === t.id);
      const dayColumns = {};

      for (let d = 1; d <= 7; d++) {
        const dayLog = taskLogs.find(l => Number(l.day) === d);
        const dayCost = dayLog
          ? Number(dayLog.transport || 0) + Number(dayLog.food || 0) + Number(dayLog.misc || 0)
          : 0;
        const workText = dayLog?.notes
          ? (dayLog.date ? `${dayLog.notes} (${dayLog.date})` : dayLog.notes)
          : '';

        dayColumns[`Day ${d} Work`] = workText;
        dayColumns[`Day ${d} Cost (৳)`] = dayCost;
      }

      return {
        'Goal ID': t.goalId,
        'Task ID': t.id,
        'Phase': t.phase,
        'School / Task Description': t.task,
        'Owner': t.assignedTo,
        'Deadline': t.deadline,
        'Status': t.status,
        'Progress (%)': t.progress ?? 0,
        'Total Hours': getTaskHours(t.id),
        'Total Expenses (৳)': getTaskExpense(t.id),
        ...dayColumns,
        'Remarks': remarksByTask[t.id] || ''
      };
    });

    exportDayWiseSchoolVisitReport(rowsForExport, remarksByTask);
  };

  // Handlers
  const handleAddGoal = (e) => {
    e.preventDefault();
    const id = `GOAL-0${goals.length + 1}`;
    setGoals([...goals, { id, ...newGoal, status: 'In Progress' }]);
    setNewGoal({ title: '', expectedResult: '', finalDeadline: '2026-12-15' });
    setModalType(null);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const id = `T-0${tasks.length + 13}`;
    setTasks([...tasks, { id, ...newTask, status: 'Not Started', progress: 0 }]);
    setNewTask({ goalId: 'GOAL-01', phase: 'General', task: '', assignedTo: '', deadline: '2026-11-25', priority: 'High' });
    setModalType(null);
  };

  const openAddFundModal = () => {
    setEditingFundId(null);
    setFundForm({ source: '', category: 'Student Collection', amount: '', date: new Date().toISOString().split('T')[0], notes: '' });
    setModalType('fund');
  };

  const openEditFundModal = (fund) => {
    setEditingFundId(fund.id);
    setFundForm({ source: fund.source, category: fund.category, amount: fund.amount, date: fund.date, notes: fund.notes || '' });
    setModalType('fund');
  };

  const handleSaveFund = (e) => {
    e.preventDefault();
    if (editingFundId) {
      setFunds(prev => prev.map(f => f.id === editingFundId ? { ...f, ...fundForm, amount: Number(fundForm.amount) } : f));
    } else {
      setFunds([{ id: `F-${Date.now()}`, ...fundForm, amount: Number(fundForm.amount) }, ...funds]);
    }
    setEditingFundId(null);
    setModalType(null);
  };

  const handleDeleteFund = (id) => {
    if (window.confirm('আপনি কি এই টাকার হিসাবটি ডিলিট করতে চান?')) {
      setFunds(prev => prev.filter(f => f.id !== id));
    }
  };

  const handleUpdateDayLog = (dayNum, field, value) => {
    setDailyLogs(prev => {
      const idx = prev.findIndex(l => l.taskId === opTaskId && l.day === dayNum);
      let updated;
      if (idx > -1) {
        updated = [...prev];
        updated[idx] = { ...updated[idx], [field]: value, date: updated[idx].date || new Date().toISOString().split('T')[0] };
      } else {
        updated = [...prev, { taskId: opTaskId, day: dayNum, date: new Date().toISOString().split('T')[0], notes: '', hours: 0, progress: 0, transport: 0, food: 0, misc: 0, [field]: value }];
      }
      if (field === 'progress') {
        setTasks(ts => ts.map(t => t.id === opTaskId ? { ...t, progress: Number(value), status: Number(value) >= 100 ? 'Completed' : Number(value) > 0 ? 'In Progress' : 'Not Started' } : t));
      }
      return updated;
    });
  };

  const open7DayForTask = (task) => {
    setOpGoalId(task.goalId);
    setOpTaskId(task.id);
    setActiveTab('operations');
  };

  const opGoalTasks = useMemo(() => tasks.filter(t => t.goalId === opGoalId), [tasks, opGoalId]);
  const activeOpTask = useMemo(() => tasks.find(t => t.id === opTaskId) || opGoalTasks[0], [tasks, opTaskId, opGoalTasks]);

  const badgeConfig = {
    synced: { bg: '#064e3b', color: '#6ee7b7', border: '#059669', text: '● Cloud Synced (Supabase)' },
    saving: { bg: '#1e3a8a', color: '#93c5fd', border: '#2563eb', text: '● Saving to Cloud...' },
    loading: { bg: '#1e293b', color: '#cbd5e1', border: '#475569', text: '● Loading Cloud...' },
    error: { bg: '#7f1d1d', color: '#fca5a5', border: '#dc2626', text: '● Cloud Error (Local Backup)' },
    local: { bg: '#78350f', color: '#fcd34d', border: '#b45309', text: '● Local Storage Mode' }
  }[syncStatus];

  return (
    <div style={{ fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif", backgroundColor: '#f1f5f9', minHeight: '100vh', color: '#0f172a' }}>

      {/* Print CSS for clean PDF output */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body, html { background: white !important; }
          main { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
          table { font-size: 11px !important; }
        }
        .print-only { display: none; }
      `}</style>

      {/* Dark Navy Top Header */}
      <header className="no-print" style={{ backgroundColor: '#0f172a', color: 'white', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ backgroundColor: '#4f46e5', padding: '8px 10px', borderRadius: '10px', fontWeight: 'bold', fontSize: '16px' }}>📋</div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h1 style={{ margin: 0, fontSize: '17px', fontWeight: '700' }}>Advanced Goal & Task System</h1>
              <span style={{ backgroundColor: badgeConfig.bg, color: badgeConfig.color, border: `1px solid ${badgeConfig.border}`, fontSize: '10px', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                {badgeConfig.text}
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', fontSize: '11px', color: '#94a3b8' }}>Multi-Goal Expense, Revenue & Daily Operational System</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ backgroundColor: '#1e293b', border: '1px solid #334155', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600' }}>
            👤 System Admin <span style={{ backgroundColor: '#312e81', color: '#a5b4fc', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', marginLeft: '4px' }}>Admin</span>
          </span>
        </div>
      </header>

      {/* Automated Red Alert Banner */}
      <div className="no-print" style={{ backgroundColor: '#e11d48', color: 'white', padding: '8px 24px', fontSize: '12px', fontWeight: '600', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>⚠️ AUTOMATED ALERT: {overdueCount} overdue task(s) requiring immediate attention!</span>
        <span onClick={() => { setFilterStatus('All'); setActiveTab('tasks'); }} style={{ cursor: 'pointer', textDecoration: 'underline' }}>Filter Delayed Tasks →</span>
      </div>

      {/* Navigation Bar & Action Buttons */}
      <div className="no-print" style={{ backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', padding: '10px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { id: 'dashboard', label: '📊 Executive Dashboard' },
            { id: 'goals', label: '🎯 Goal Register' },
            { id: 'tasks', label: '📑 Task Tracker & Workflow' },
            { id: 'operations', label: '📈 7-Day Daily Operations & Cards' },
            { id: 'funds', label: '💰 Student & Management Funds' },
            { id: 'sop', label: '📖 Operating Rules (SOP)' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '7px 13px',
                borderRadius: '8px',
                border: activeTab === tab.id ? '1.5px solid #eab308' : '1px solid #e2e8f0',
                backgroundColor: activeTab === tab.id ? '#fefce8' : 'white',
                color: activeTab === tab.id ? '#1e293b' : '#475569',
                fontWeight: activeTab === tab.id ? '700' : '500',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Action Buttons + NEW expense's Area button */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button onClick={openAddFundModal} style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '7px 13px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '12px' }}>
            + Add Money / Sale
          </button>
          <button onClick={() => setModalType('goal')} style={{ backgroundColor: '#0f172a', color: 'white', border: 'none', padding: '7px 13px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '12px' }}>
            + New Goal
          </button>
          <button onClick={() => setModalType('task')} style={{ backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '7px 13px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '12px' }}>
            + New Task
          </button>
          <button
            onClick={() => setActiveTab('expenses')}
            style={{
              backgroundColor: activeTab === 'expenses' ? '#be123c' : '#e11d48',
              color: 'white',
              border: activeTab === 'expenses' ? '2px solid #881337' : 'none',
              padding: '7px 14px',
              borderRadius: '8px',
              fontWeight: '800',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            💸 expense's Area
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: '1320px', margin: '20px auto', padding: '0 20px' }}>

        {/* TAB 1: EXECUTIVE DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Top KPI Summary Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px', marginBottom: '24px' }}>
              <div style={{ backgroundColor: 'white', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <p style={{ margin: 0, fontSize: '10px', fontWeight: '700', color: '#64748b' }}>ACTIVE PRIMARY GOALS</p>
                <h3 style={{ margin: '6px 0 4px 0', fontSize: '24px', fontWeight: '900', color: '#4f46e5' }}>{goals.length} Goals</h3>
                <p style={{ margin: 0, fontSize: '11px', color: '#94a3b8' }}>Multi-Goal Tracking</p>
              </div>
              <div style={{ backgroundColor: 'white', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <p style={{ margin: 0, fontSize: '10px', fontWeight: '700', color: '#64748b' }}>TOTAL SUB-TASKS</p>
                <h3 style={{ margin: '6px 0 4px 0', fontSize: '24px', fontWeight: '900', color: '#0f172a' }}>{tasks.length}</h3>
                <p style={{ margin: 0, fontSize: '11px', color: '#059669', fontWeight: '600' }}>{completedCount} Done / {inProgressCount} In Progress</p>
              </div>
              <div
                onClick={() => setActiveTab('expenses')}
                title="Click to open expense's Area & print PDF"
                style={{ cursor: 'pointer', backgroundColor: 'white', padding: '18px', borderRadius: '12px', border: '1.5px solid #a7f3d0' }}
              >
                <p style={{ margin: 0, fontSize: '10px', fontWeight: '700', color: '#64748b' }}>TOTAL SYSTEM EXPENSES ↗</p>
                <h3 style={{ margin: '6px 0 4px 0', fontSize: '24px', fontWeight: '900', color: '#059669' }}>৳{totalSystemExpenses.toLocaleString()}</h3>
                <p style={{ margin: 0, fontSize: '11px', color: '#e11d48', fontWeight: '600' }}>Click to view expense's Area & PDF</p>
              </div>
              <div onClick={() => setActiveTab('funds')} title="Click to edit or manage funds" style={{ cursor: 'pointer', backgroundColor: 'white', padding: '18px', borderRadius: '12px', border: '1.5px solid #bfdbfe' }}>
                <p style={{ margin: 0, fontSize: '10px', fontWeight: '700', color: '#64748b' }}>TOTAL FUNDS RECEIVED ✎</p>
                <h3 style={{ margin: '6px 0 4px 0', fontSize: '22px', fontWeight: '900', color: '#2563eb' }}>৳{totalFundsReceived.toLocaleString()}</h3>
                <p style={{ margin: 0, fontSize: '11px', color: '#64748b' }}>Student: ৳{totalStudentMoney.toLocaleString()} | Mgmt: ৳{totalManagementMoney.toLocaleString()}</p>
              </div>
              <div style={{ backgroundColor: 'white', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <p style={{ margin: 0, fontSize: '10px', fontWeight: '700', color: '#64748b' }}>NET CASH BALANCE</p>
                <h3 style={{ margin: '6px 0 4px 0', fontSize: '22px', fontWeight: '900', color: netBalance >= 0 ? '#0f172a' : '#e11d48' }}>৳{netBalance.toLocaleString()}</h3>
                <p style={{ margin: 0, fontSize: '11px', color: '#64748b' }}>Formula: Funds - Expenses</p>
              </div>
            </div>

            {/* ALL PRIMARY GOALS & EXPENSES OVERVIEW */}
            <h3 style={{ fontSize: '13px', fontWeight: '800', color: '#1e293b', marginBottom: '14px', letterSpacing: '0.5px' }}>ALL PRIMARY GOALS & EXPENSES OVERVIEW</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '16px' }}>
              {goals.map(goal => {
                const gExp = getGoalExpense(goal.id);
                const gPct = getGoalProgress(goal.id);
                const gSubCount = tasks.filter(t => t.goalId === goal.id).length;
                return (
                  <div key={goal.id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ backgroundColor: '#eef2ff', color: '#4f46e5', fontSize: '11px', fontWeight: '800', padding: '2px 8px', borderRadius: '6px' }}>{goal.id}</span>
                          <span style={{ backgroundColor: '#e0f2fe', color: '#0284c7', fontSize: '11px', fontWeight: '700', padding: '2px 8px', borderRadius: '10px' }}>{goal.status}</span>
                        </div>
                        <h4 style={{ margin: '0 0 6px 0', fontSize: '15px', fontWeight: '800', color: '#0f172a' }}>{goal.title}</h4>
                        <p style={{ margin: '0 0 14px 0', fontSize: '12px', color: '#64748b' }}>Expected Result: <strong style={{ color: '#334155' }}>{goal.expectedResult}</strong></p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '20px', fontWeight: '900', color: '#4f46e5' }}>{gPct}%</span>
                        <p style={{ margin: 0, fontSize: '10px', color: '#94a3b8' }}>Completion Rate</p>
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '10px', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#065f46' }}>💵 Total Goal Expenses Logged:</span>
                      <span style={{ fontSize: '14px', fontWeight: '900', color: '#059669' }}>৳{gExp.toLocaleString()} BDT</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748b', marginBottom: '6px' }}>
                      <span>{gSubCount} Sub-tasks assigned</span>
                      <span>Deadline: {goal.finalDeadline}</span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: '#e2e8f0', height: '6px', borderRadius: '4px' }}>
                      <div style={{ width: `${gPct}%`, backgroundColor: '#4f46e5', height: '6px', borderRadius: '4px' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* NEW TAB: EXPENSE'S AREA (ONLY ACTUAL EXPENSES + PDF PRINT) */}
        {activeTab === 'expenses' && (
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
            {/* Print-only Header */}
            <div className="print-only" style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '2px solid #0f172a', paddingBottom: '12px' }}>
              <h1 style={{ margin: 0, fontSize: '20px', color: '#0f172a' }}>KeaKids — Official System Expense Report</h1>
              <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#475569' }}>
                Generated on: {new Date().toLocaleString()} | Filter: {expenseFilterGoal === 'All' ? 'All Primary Goals' : expenseFilterGoal}
              </p>
            </div>

            {/* Screen Controls */}
            <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '900', color: '#0f172a' }}>💸 expense's Area — Real-Time Expense Ledger</h2>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#64748b' }}>
                  Showing only logged expenses (&gt; ৳0). Synced live via Supabase for all directors.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                <select
                  value={expenseFilterGoal}
                  onChange={e => setExpenseFilterGoal(e.target.value)}
                  style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '12px', fontWeight: '600' }}
                >
                  <option value="All">All Primary Goals ({goals.length})</option>
                  {goals.map(g => (
                    <option key={g.id} value={g.id}>{g.id}: {g.title}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={{
                    backgroundColor: '#0f172a',
                    color: 'white',
                    border: 'none',
                    padding: '9px 16px',
                    borderRadius: '8px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  🖨️ Print / Save PDF
                </button>
              </div>
            </div>

            {/* Expense Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '20px' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748b' }}>EXPENSE ENTRIES</span>
                <h3 style={{ margin: '4px 0 0 0', fontSize: '20px', fontWeight: '900' }}>{expenseEntries.length}</h3>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748b' }}>TOTAL TRANSPORT</span>
                <h3 style={{ margin: '4px 0 0 0', fontSize: '20px', fontWeight: '900', color: '#0284c7' }}>৳{expenseAreaTotals.transport.toLocaleString()}</h3>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748b' }}>TOTAL FOOD</span>
                <h3 style={{ margin: '4px 0 0 0', fontSize: '20px', fontWeight: '900', color: '#d97706' }}>৳{expenseAreaTotals.food.toLocaleString()}</h3>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748b' }}>OTHER / PRINT / MISC</span>
                <h3 style={{ margin: '4px 0 0 0', fontSize: '20px', fontWeight: '900', color: '#7c3aed' }}>৳{expenseAreaTotals.misc.toLocaleString()}</h3>
              </div>
              <div style={{ backgroundColor: '#ecfdf5', padding: '14px', borderRadius: '10px', border: '1.5px solid #a7f3d0' }}>
                <span style={{ fontSize: '10px', fontWeight: '800', color: '#065f46' }}>GRAND TOTAL EXPENSES</span>
                <h3 style={{ margin: '4px 0 0 0', fontSize: '22px', fontWeight: '900', color: '#059669' }}>৳{expenseAreaTotals.total.toLocaleString()}</h3>
              </div>
            </div>

            {/* Expense Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px' }}>
                <thead style={{ backgroundColor: '#0f172a', color: 'white', fontSize: '11px' }}>
                  <tr>
                    <th style={{ padding: '10px 12px' }}>DATE</th>
                    <th style={{ padding: '10px 12px' }}>GOAL ID</th>
                    <th style={{ padding: '10px 12px' }}>TASK</th>
                    <th style={{ padding: '10px 12px' }}>DAY</th>
                    <th style={{ padding: '10px 12px' }}>OWNER</th>
                    <th style={{ padding: '10px 12px' }}>EXPENSE DETAILS / NOTES</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right' }}>TRANSPORT</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right' }}>FOOD</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right' }}>OTHER/PRINT</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right' }}>TOTAL (৳)</th>
                  </tr>
                </thead>
                <tbody>
                  {expenseEntries.length === 0 ? (
                    <tr>
                      <td colSpan="10" style={{ padding: '24px', textAlign: 'center', color: '#94a3b8' }}>
                        No expenses found for this selection.
                      </td>
                    </tr>
                  ) : (
                    expenseEntries.map(item => (
                      <tr key={item.key} style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '10px 12px', whiteSpace: 'nowrap' }}>{item.date}</td>
                        <td style={{ padding: '10px 12px', fontWeight: '700', color: '#4f46e5' }}>{item.goalId}</td>
                        <td style={{ padding: '10px 12px' }}>
                          <div style={{ fontWeight: '700', color: '#0f172a' }}>{item.taskId}</div>
                          <div style={{ fontSize: '11px', color: '#64748b' }}>{item.taskTitle}</div>
                        </td>
                        <td style={{ padding: '10px 12px' }}>Day {item.day}</td>
                        <td style={{ padding: '10px 12px' }}>{item.owner}</td>
                        <td style={{ padding: '10px 12px', color: '#334155' }}>{item.notes}</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right' }}>৳{item.transport.toLocaleString()}</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right' }}>৳{item.food.toLocaleString()}</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right' }}>৳{item.misc.toLocaleString()}</td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: '800', color: '#059669' }}>৳{item.total.toLocaleString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
                {expenseEntries.length > 0 && (
                  <tfoot style={{ backgroundColor: '#f1f5f9', fontWeight: '900', borderTop: '2px solid #0f172a' }}>
                    <tr>
                      <td colSpan="6" style={{ padding: '12px', textAlign: 'right' }}>GRAND TOTAL:</td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>৳{expenseAreaTotals.transport.toLocaleString()}</td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>৳{expenseAreaTotals.food.toLocaleString()}</td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>৳{expenseAreaTotals.misc.toLocaleString()}</td>
                      <td style={{ padding: '12px', textAlign: 'right', color: '#059669', fontSize: '14px' }}>৳{expenseAreaTotals.total.toLocaleString()}</td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: GOAL REGISTER */}
        {activeTab === 'goals' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '16px' }}>
            {goals.map(goal => (
              <div key={goal.id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ backgroundColor: '#eef2ff', color: '#4f46e5', fontSize: '11px', fontWeight: '800', padding: '3px 8px', borderRadius: '6px' }}>{goal.id}</span>
                  <span style={{ fontSize: '12px', fontWeight: '800', color: '#059669' }}>Expense: ৳{getGoalExpense(goal.id).toLocaleString()}</span>
                </div>
                <h3 style={{ margin: '0 0 6px 0', fontSize: '15px', fontWeight: 'bold' }}>{goal.title}</h3>
                <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#475569' }}>Expected Result: <strong>{goal.expectedResult}</strong></p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: '#94a3b8' }}>Deadline: {goal.finalDeadline}</span>
                  <button onClick={() => { setFilterGoal(goal.id); setActiveTab('tasks'); }} style={{ backgroundColor: '#eef2ff', color: '#4f46e5', border: 'none', padding: '5px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}>
                    View Tasks →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: TASK TRACKER & WORKFLOW */}
        {activeTab === 'tasks' && (
          <div>
            <div style={{ backgroundColor: 'white', padding: '14px 18px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>🌪️ Filters:</span>
                <select value={filterGoal} onChange={e => setFilterGoal(e.target.value)} style={{ padding: '7px 12px', borderRadius: '8px', border: '1.5px solid #eab308', fontSize: '12px', fontWeight: '600', minWidth: '240px' }}>
                  <option value="All">All Primary Goals ({goals.length})</option>
                  {goals.map(g => <option key={g.id} value={g.id}>{g.id}: {g.title}</option>)}
                </select>
                <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)} style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '12px' }}>
                  <option value="All">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                </select>
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '12px' }}>
                  <option value="All">All Statuses</option>
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleExportFilteredTasks}
                style={{
                  backgroundColor: '#047857',
                  color: 'white',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                📥 Export Day-Wise Excel ({filteredTasks.length})
              </button>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px' }}>
                <thead style={{ backgroundColor: '#0f172a', color: 'white', fontSize: '11px' }}>
                  <tr>
                    <th style={{ padding: '12px 14px' }}>GOAL ID</th>
                    <th style={{ padding: '12px 14px' }}>TASK ID</th>
                    <th style={{ padding: '12px 14px' }}>PHASE</th>
                    <th style={{ padding: '12px 14px' }}>TASK DESCRIPTION</th>
                    <th style={{ padding: '12px 14px' }}>OWNER</th>
                    <th style={{ padding: '12px 14px' }}>DEADLINE</th>
                    <th style={{ padding: '12px 14px' }}>TOTAL EXPENSES</th>
                    <th style={{ padding: '12px 14px' }}>TOTAL HOURS</th>
                    <th style={{ padding: '12px 14px' }}>STATUS</th>
                    <th style={{ padding: '12px 14px' }}>PROGRESS</th>
                    <th style={{ padding: '12px 14px' }}>REMARKS</th>
                    <th style={{ padding: '12px 14px' }}>DAILY CARD</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.map(t => {
                    const tExp = getTaskExpense(t.id);
                    const tHrs = getTaskHours(t.id);
                    const isOverdue = t.status !== 'Completed' && t.deadline < '2026-11-16';
                    return (
                      <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '12px 14px' }}><span style={{ backgroundColor: '#eef2ff', color: '#4f46e5', padding: '2px 7px', borderRadius: '6px', fontWeight: '700', fontSize: '11px' }}>{t.goalId}</span></td>
                        <td style={{ padding: '12px 14px', fontWeight: '800', color: '#4f46e5' }}>{t.id}</td>
                        <td style={{ padding: '12px 14px' }}><span style={{ backgroundColor: '#f1f5f9', padding: '2px 8px', borderRadius: '6px', fontSize: '11px', color: '#475569' }}>{t.phase}</span></td>
                        <td style={{ padding: '12px 14px', fontWeight: '700', color: '#0f172a' }}>{t.task}</td>
                        <td style={{ padding: '12px 14px', color: '#475569' }}>{t.assignedTo}</td>
                        <td style={{ padding: '12px 14px' }}>
                          <div style={{ fontWeight: '600' }}>{t.deadline}</div>
                          {t.status === 'Completed' ? (
                            <span style={{ backgroundColor: '#dcfce7', color: '#166534', fontSize: '10px', padding: '1px 6px', borderRadius: '4px', fontWeight: '700' }}>Completed</span>
                          ) : isOverdue ? (
                            <span style={{ backgroundColor: '#ffe4e6', color: '#e11d48', fontSize: '10px', padding: '1px 6px', borderRadius: '4px', fontWeight: '700' }}>Overdue</span>
                          ) : (
                            <span style={{ backgroundColor: '#fef3c7', color: '#d97706', fontSize: '10px', padding: '1px 6px', borderRadius: '4px', fontWeight: '700' }}>Active</span>
                          )}
                        </td>
                        <td style={{ padding: '12px 14px', fontWeight: '800', color: '#059669' }}>৳{tExp.toLocaleString()}</td>
                        <td style={{ padding: '12px 14px', color: '#475569' }}>{tHrs} hrs</td>
                        <td style={{ padding: '12px 14px' }}>
                          <select
                            value={t.status}
                            onChange={e => setTasks(prev => prev.map(item => item.id === t.id ? { ...item, status: e.target.value, progress: e.target.value === 'Completed' ? 100 : item.progress } : item))}
                            style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '11px', fontWeight: '700', backgroundColor: t.status === 'Completed' ? '#dcfce7' : t.status === 'In Progress' ? '#e0f2fe' : '#f8fafc' }}
                          >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                        <td style={{ padding: '12px 14px', fontWeight: '800', color: '#4f46e5' }}>{t.progress}%</td>
                        <td style={{ padding: '12px 14px' }}>
                          <input
                            type="text"
                            placeholder="Add remark..."
                            value={remarksByTask[t.id] || ''}
                            onChange={e => setRemarksByTask(prev => ({ ...prev, [t.id]: e.target.value }))}
                            style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '11px', width: '140px' }}
                          />
                        </td>
                        <td style={{ padding: '12px 14px' }}>
                          <button onClick={() => open7DayForTask(t)} style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', padding: '5px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', cursor: 'pointer', color: '#334155' }}>
                            7-Day Card
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: 7-DAY DAILY OPERATIONS & CARDS */}
        {activeTab === 'operations' && (
          <div>
            <div style={{ backgroundColor: 'white', padding: '18px 22px', borderRadius: '14px', border: '1px solid #e2e8f0', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span style={{ fontSize: '10px', fontWeight: '800', color: '#4f46e5', letterSpacing: '0.5px' }}>7-DAY WORKFLOW CARDS & EXPENSE ENGINE</span>
                <h2 style={{ margin: '4px 0', fontSize: '18px', fontWeight: '900' }}>{activeOpTask ? `${activeOpTask.id}: ${activeOpTask.task}` : 'Select a Task'}</h2>
                <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Goal: <strong>{opGoalId}</strong> | Owner: <strong>{activeOpTask?.assignedTo}</strong></p>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#64748b', marginBottom: '4px' }}>SELECT GOAL</label>
                  <select
                    value={opGoalId}
                    onChange={e => {
                      setOpGoalId(e.target.value);
                      const first = tasks.find(t => t.goalId === e.target.value);
                      if (first) setOpTaskId(first.id);
                    }}
                    style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '12px', fontWeight: '600', minWidth: '220px' }}
                  >
                    {goals.map(g => <option key={g.id} value={g.id}>{g.id}: {g.title}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#64748b', marginBottom: '4px' }}>SELECT TASK</label>
                  <select value={opTaskId} onChange={e => setOpTaskId(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '12px', fontWeight: '600', minWidth: '220px' }}>
                    {opGoalTasks.map(t => <option key={t.id} value={t.id}>{t.id}: {t.task}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '20px' }}>
              <div style={{ backgroundColor: 'white', padding: '16px 20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748b' }}>TOTAL HOURS LOGGED</span>
                <h3 style={{ margin: '6px 0 0 0', fontSize: '20px', fontWeight: '900' }}>{getTaskHours(opTaskId)} Hours</h3>
              </div>
              <div style={{ backgroundColor: '#ecfdf5', padding: '16px 20px', borderRadius: '12px', border: '1.5px solid #a7f3d0' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#065f46' }}>TOTAL TASK EXPENSES</span>
                <h3 style={{ margin: '6px 0 0 0', fontSize: '20px', fontWeight: '900', color: '#059669' }}>৳{getTaskExpense(opTaskId).toLocaleString()} BDT</h3>
              </div>
              <div style={{ backgroundColor: 'white', padding: '16px 20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748b' }}>TASK PROGRESS</span>
                <h3 style={{ margin: '6px 0 0 0', fontSize: '20px', fontWeight: '900', color: '#4f46e5' }}>{activeOpTask?.progress || 0}%</h3>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '16px' }}>
              {[1, 2, 3, 4, 5, 6, 7].map(dayNum => {
                const log = dailyLogs.find(l => l.taskId === opTaskId && l.day === dayNum) || { notes: '', hours: 0, progress: 0, transport: 0, food: 0, misc: 0, date: '' };
                const dayTotal = Number(log.transport || 0) + Number(log.food || 0) + Number(log.misc || 0);
                return (
                  <div key={dayNum} style={{ backgroundColor: 'white', padding: '18px', borderRadius: '14px', border: dayTotal > 0 || log.notes ? '1.5px solid #10b981' : '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '900', color: '#4f46e5' }}>DAY {dayNum} CARD</span>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>{log.date || 'Not Logged'}</span>
                    </div>

                    <label style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#64748b', marginBottom: '4px' }}>WORK OUTPUT / NOTES</label>
                    <textarea
                      rows="2"
                      placeholder={`Log Day ${dayNum} output...`}
                      value={log.notes}
                      onChange={e => handleUpdateDayLog(dayNum, 'notes', e.target.value)}
                      style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '12px', marginBottom: '10px', boxSizing: 'border-box' }}
                    />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '9px', fontWeight: '700', color: '#64748b', marginBottom: '2px' }}>HOURS WORKED</label>
                        <input type="number" min="0" value={log.hours} onChange={e => handleUpdateDayLog(dayNum, 'hours', Number(e.target.value))} style={{ width: '100%', padding: '6px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px', fontWeight: 'bold', textAlign: 'center', boxSizing: 'border-box' }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '9px', fontWeight: '700', color: '#64748b', marginBottom: '2px' }}>PROGRESS %</label>
                        <input type="number" min="0" max="100" value={log.progress} onChange={e => handleUpdateDayLog(dayNum, 'progress', Number(e.target.value))} style={{ width: '100%', padding: '6px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12px', fontWeight: 'bold', textAlign: 'center', color: '#4f46e5', boxSizing: 'border-box' }} />
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '10px', fontWeight: '800', color: '#059669' }}>DAY {dayNum} EXPENSES (৳)</span>
                        <span style={{ fontSize: '11px', fontWeight: '800', color: '#0f172a' }}>৳{dayTotal}</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                        <div>
                          <span style={{ fontSize: '9px', color: '#64748b', display: 'block' }}>Transport</span>
                          <input type="number" min="0" value={log.transport} onChange={e => handleUpdateDayLog(dayNum, 'transport', Number(e.target.value))} style={{ width: '100%', padding: '4px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '11px', boxSizing: 'border-box' }} />
                        </div>
                        <div>
                          <span style={{ fontSize: '9px', color: '#64748b', display: 'block' }}>Food Bill</span>
                          <input type="number" min="0" value={log.food} onChange={e => handleUpdateDayLog(dayNum, 'food', Number(e.target.value))} style={{ width: '100%', padding: '4px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '11px', boxSizing: 'border-box' }} />
                        </div>
                        <div>
                          <span style={{ fontSize: '9px', color: '#64748b', display: 'block' }}>Other/Print</span>
                          <input type="number" min="0" value={log.misc} onChange={e => handleUpdateDayLog(dayNum, 'misc', Number(e.target.value))} style={{ width: '100%', padding: '4px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '11px', boxSizing: 'border-box' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: STUDENT & MANAGEMENT FUNDS */}
        {activeTab === 'funds' && (
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '17px', fontWeight: '800' }}>Student Collections & Management Funds Ledger</h2>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#64748b' }}>
                  Total Received: <strong style={{ color: '#2563eb' }}>৳{totalFundsReceived.toLocaleString()}</strong> | Total Spent: <strong style={{ color: '#e11d48' }}>৳{totalSystemExpenses.toLocaleString()}</strong> | Net Cash Balance: <strong style={{ color: '#059669' }}>৳{netBalance.toLocaleString()}</strong>
                </p>
              </div>
              <button onClick={openAddFundModal} style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '9px 16px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '12px' }}>
                + Add Money / Student Sale
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px' }}>
              <thead style={{ backgroundColor: '#0f172a', color: 'white' }}>
                <tr>
                  <th style={{ padding: '12px 14px' }}>DATE</th>
                  <th style={{ padding: '12px 14px' }}>SOURCE / DESCRIPTION</th>
                  <th style={{ padding: '12px 14px' }}>CATEGORY</th>
                  <th style={{ padding: '12px 14px' }}>NOTES</th>
                  <th style={{ padding: '12px 14px', textAlign: 'right' }}>AMOUNT (BDT)</th>
                  <th style={{ padding: '12px 14px', textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {funds.length === 0 ? (
                  <tr><td colSpan="6" style={{ padding: '24px', textAlign: 'center', color: '#94a3b8' }}>No fund entries found. Click "+ Add Money / Student Sale" to log daily receipts.</td></tr>
                ) : (
                  funds.map(f => (
                    <tr key={f.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px 14px' }}>{f.date}</td>
                      <td style={{ padding: '12px 14px', fontWeight: '700' }}>{f.source}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <span style={{ backgroundColor: f.category === 'Student Collection' ? '#dcfce7' : '#dbeafe', color: f.category === 'Student Collection' ? '#166534' : '#1e40af', padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                          {f.category}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px', color: '#64748b' }}>{f.notes}</td>
                      <td style={{ padding: '12px 14px', textAlign: 'right', fontWeight: '800', color: '#059669' }}>+ ৳{Number(f.amount).toLocaleString()}</td>
                      <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                        <button onClick={() => openEditFundModal(f)} style={{ backgroundColor: '#eef2ff', color: '#4f46e5', border: 'none', padding: '4px 9px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', cursor: 'pointer', marginRight: '6px' }}>
                          Edit
                        </button>
                        <button onClick={() => handleDeleteFund(f.id)} style={{ backgroundColor: '#ffe4e6', color: '#e11d48', border: 'none', padding: '4px 9px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 6: SOP */}
        {activeTab === 'sop' && (
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
            <h2 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '800' }}>Operating Rules & Formula Guide (SOP)</h2>
            <ul style={{ fontSize: '13px', color: '#334155', lineHeight: '1.8', paddingLeft: '20px' }}>
              <li><strong>Total Funds Received:</strong> Automatically sums all entries under <em>Student Collection</em> and <em>Management Fund</em>.</li>
              <li><strong>Total System Expenses:</strong> Automatically sums all daily expenses entered in the <strong>7-Day Daily Operations & Cards</strong> tab.</li>
              <li><strong>expense's Area & PDF:</strong> Shows only actual expenses (&gt; ৳0). Click <strong>Print / Save PDF</strong> to export or print an official expense statement.</li>
              <li><strong>Net Cash Balance:</strong> Calculated as <code>Total Funds Received - Total System Expenses</code>.</li>
            </ul>
          </div>
        )}
      </main>

      {/* MODALS */}
      {modalType && (
        <div className="no-print" style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '14px', width: '420px', maxWidth: '92%' }}>
            {modalType === 'goal' && (
              <form onSubmit={handleAddGoal}>
                <h3 style={{ margin: '0 0 14px 0', fontSize: '16px' }}>+ Create New Primary Goal</h3>
                <input required placeholder="Goal Title" value={newGoal.title} onChange={e => setNewGoal({ ...newGoal, title: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <input required placeholder="Expected Result" value={newGoal.expectedResult} onChange={e => setNewGoal({ ...newGoal, expectedResult: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <input type="date" required value={newGoal.finalDeadline} onChange={e => setNewGoal({ ...newGoal, finalDeadline: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button type="button" onClick={() => setModalType(null)} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#e2e8f0', cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#0f172a', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Save Goal</button>
                </div>
              </form>
            )}

            {modalType === 'task' && (
              <form onSubmit={handleAddTask}>
                <h3 style={{ margin: '0 0 14px 0', fontSize: '16px' }}>+ Create New Sub-Task</h3>
                <select value={newTask.goalId} onChange={e => setNewTask({ ...newTask, goalId: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}>
                  {goals.map(g => <option key={g.id} value={g.id}>{g.id}: {g.title}</option>)}
                </select>
                <input required placeholder="Phase (e.g. BDJobs / Printing)" value={newTask.phase} onChange={e => setNewTask({ ...newTask, phase: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <input required placeholder="Task Description" value={newTask.task} onChange={e => setNewTask({ ...newTask, task: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <input required placeholder="Assigned Owner (e.g. Mithun / Ananda)" value={newTask.assignedTo} onChange={e => setNewTask({ ...newTask, assignedTo: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <input type="date" required value={newTask.deadline} onChange={e => setNewTask({ ...newTask, deadline: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button type="button" onClick={() => setModalType(null)} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#e2e8f0', cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#4f46e5', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Save Task</button>
                </div>
              </form>
            )}

            {modalType === 'fund' && (
              <form onSubmit={handleSaveFund}>
                <h3 style={{ margin: '0 0 14px 0', fontSize: '16px' }}>{editingFundId ? '✎ Edit Money / Sale Entry' : '+ Add Money / Student Sale'}</h3>
                <input type="date" required value={fundForm.date} onChange={e => setFundForm({ ...fundForm, date: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <select value={fundForm.category} onChange={e => setFundForm({ ...fundForm, category: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}>
                  <option value="Student Collection">Student Collection (From Students)</option>
                  <option value="Management Fund">Management Fund (From Management)</option>
                </select>
                <input required placeholder="Source (e.g. 10 Students Model Test / Office Fund)" value={fundForm.source} onChange={e => setFundForm({ ...fundForm, source: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <input type="number" min="0" required placeholder="Amount (BDT)" value={fundForm.amount} onChange={e => setFundForm({ ...fundForm, amount: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <input placeholder="Notes (optional)" value={fundForm.notes} onChange={e => setFundForm({ ...fundForm, notes: e.target.value })} style={{ width: '100%', padding: '9px', marginBottom: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button type="button" onClick={() => setModalType(null)} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#e2e8f0', cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#059669', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>{editingFundId ? 'Update Entry' : 'Save Money'}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
