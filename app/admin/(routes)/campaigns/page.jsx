'use client';

import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import {
  Loader2,
  Send,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  FileText,
  Save,
  Trash2,
  X,
  Eye,
  Code2,
  Mail,
  Upload,
  UserPlus,
  ChevronDown,
  ChevronUp,
  Ban,
  StopCircle,
} from 'lucide-react';

const SOURCE_OPTIONS = [
  { value: 'leads', label: 'Lead Emails' },
  { value: 'uploaded', label: 'Uploaded List' },
  { value: 'both', label: 'Both Combined' },
];

const inputClass =
  'w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white';

const STATUS_META = {
  sending: { label: 'Sending', icon: Clock, className: 'bg-amber-50 text-amber-700' },
  completed: { label: 'Completed', icon: CheckCircle2, className: 'bg-green-50 text-green-700' },
  failed: { label: 'Failed', icon: XCircle, className: 'bg-red-50 text-red-700' },
  cancelled: { label: 'Cancelled', icon: Ban, className: 'bg-gray-100 text-gray-600' },
};

// Gap between batch requests, on top of the server-side per-email
// throttle inside each batch — just extra breathing room for the SMTP
// provider between chunks.
const BATCH_GAP_MS = 400;

export default function AdminCampaignsPage() {
  const [form, setForm] = useState({ subject: '', message: '', isHtml: false });
  const [showPreview, setShowPreview] = useState(true);
  const [recipientCount, setRecipientCount] = useState(null);
  const [countLoading, setCountLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const drivingRef = useRef(new Set()); // campaign ids this tab is actively batch-sending
  const [cancellingId, setCancellingId] = useState(null);

  const [templates, setTemplates] = useState([]);
  const [templatesLoading, setTemplatesLoading] = useState(true);
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [saveTemplateOpen, setSaveTemplateOpen] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [savingTemplate, setSavingTemplate] = useState(false);

  const [testEmail, setTestEmail] = useState('');
  const [sendingTest, setSendingTest] = useState(false);

  const [recipientSource, setRecipientSource] = useState('leads');

  const [subscribers, setSubscribers] = useState([]);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [subscribersLoading, setSubscribersLoading] = useState(true);
  const [showSubscriberList, setShowSubscriberList] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [newSubscriberEmail, setNewSubscriberEmail] = useState('');
  const [addingSubscriber, setAddingSubscriber] = useState(false);

  const fetchTemplates = () => {
    setTemplatesLoading(true);
    fetch('/api/campaigns/templates')
      .then((res) => res.json())
      .then((data) => setTemplates(data.data || []))
      .catch(() => {})
      .finally(() => setTemplatesLoading(false));
  };

  const applyTemplate = (id) => {
    setSelectedTemplateId(id);
    if (!id) return;
    const template = templates.find((t) => t._id === id);
    if (!template) return;
    setForm({ subject: template.subject, message: template.message, isHtml: !!template.isHtml });
    setShowPreview(true);
    setConfirming(false);
  };

  const saveAsTemplate = async () => {
    if (!templateName.trim()) {
      toast.error('Give the template a name');
      return;
    }
    setSavingTemplate(true);
    try {
      const res = await fetch('/api/campaigns/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: templateName, ...form }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success('Template saved');
        setSaveTemplateOpen(false);
        setTemplateName('');
        fetchTemplates();
      } else {
        toast.error(data.error || 'Failed to save template');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSavingTemplate(false);
    }
  };

  const deleteTemplate = async (id) => {
    if (!confirm('Delete this template?')) return;
    try {
      const res = await fetch(`/api/campaigns/templates/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Template deleted');
        if (selectedTemplateId === id) setSelectedTemplateId('');
        fetchTemplates();
      } else {
        toast.error('Failed to delete template');
      }
    } catch {
      toast.error('Network error. Please try again.');
    }
  };

  const sendTestEmail = async () => {
    if (!testEmail.trim()) {
      toast.error('Enter an email address to send the test to');
      return;
    }
    setSendingTest(true);
    try {
      const res = await fetch('/api/campaigns/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: testEmail, ...form }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success(`Test email sent to ${data.sentTo} — check the inbox`);
      } else {
        toast.error(data.error || 'Failed to send test email');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSendingTest(false);
    }
  };

  const fetchRecipientCount = (source = recipientSource) => {
    setCountLoading(true);
    fetch(`/api/campaigns/recipients?source=${source}`)
      .then((res) => res.json())
      .then((data) => setRecipientCount(data.count ?? 0))
      .catch(() => setRecipientCount(null))
      .finally(() => setCountLoading(false));
  };

  const fetchSubscribers = () => {
    setSubscribersLoading(true);
    fetch('/api/subscribers')
      .then((res) => res.json())
      .then((data) => {
        setSubscribers(data.data || []);
        setSubscriberCount(data.count ?? 0);
      })
      .catch(() => {})
      .finally(() => setSubscribersLoading(false));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file later
    if (!file) return;

    setUploading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch('/api/subscribers/upload', { method: 'POST', body });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success(
          `Found ${data.found} email${data.found === 1 ? '' : 's'} — added ${data.added} new (${data.duplicates} already in the list)`
        );
        fetchSubscribers();
        if (recipientSource !== 'leads') fetchRecipientCount();
      } else {
        toast.error(data.error || 'Upload failed');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const addSubscriberManually = async () => {
    if (!newSubscriberEmail.trim()) {
      toast.error('Enter an email address');
      return;
    }
    setAddingSubscriber(true);
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newSubscriberEmail }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success('Added to the list');
        setNewSubscriberEmail('');
        fetchSubscribers();
        if (recipientSource !== 'leads') fetchRecipientCount();
      } else {
        toast.error(data.error || 'Failed to add email');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setAddingSubscriber(false);
    }
  };

  const deleteSubscriber = async (id) => {
    try {
      const res = await fetch(`/api/subscribers/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchSubscribers();
        if (recipientSource !== 'leads') fetchRecipientCount();
      } else {
        toast.error('Failed to remove email');
      }
    } catch {
      toast.error('Network error. Please try again.');
    }
  };

  const clearAllSubscribers = async () => {
    if (!confirm(`Remove all ${subscriberCount} emails from the uploaded list? This can't be undone.`)) return;
    try {
      const res = await fetch('/api/subscribers/clear', { method: 'DELETE' });
      if (res.ok) {
        toast.success('List cleared');
        fetchSubscribers();
        if (recipientSource !== 'leads') fetchRecipientCount();
      } else {
        toast.error('Failed to clear list');
      }
    } catch {
      toast.error('Network error. Please try again.');
    }
  };

  const fetchHistory = () => {
    setLoadingHistory(true);
    fetch('/api/campaigns')
      .then((res) => res.json())
      .then((data) => {
        const list = data.data || [];
        setCampaigns(list);
        // Resume driving any campaign still marked "sending" that this tab
        // isn't already pushing along — covers a page reload/reopen mid-send.
        list.filter((c) => c.status === 'sending').forEach((c) => driveCampaign(c._id));
      })
      .catch(() => {})
      .finally(() => setLoadingHistory(false));
  };

  // Repeatedly calls send-batch for a campaign until it's done, failed, or
  // cancelled. Runs entirely from the browser — the admin needs to keep
  // this tab open for a large campaign to finish sending.
  const driveCampaign = async (id) => {
    if (drivingRef.current.has(id)) return;
    drivingRef.current.add(id);
    try {
      let done = false;
      while (!done) {
        let res;
        try {
          res = await fetch(`/api/campaigns/${id}/send-batch`, { method: 'POST' });
        } catch {
          break; // network hiccup — the next history poll will pick this campaign back up
        }
        if (!res.ok) break;
        const data = await res.json().catch(() => ({}));
        done = !!data.done;
        fetchHistory();
        if (!done) await new Promise((r) => setTimeout(r, BATCH_GAP_MS));
      }
    } finally {
      drivingRef.current.delete(id);
    }
  };

  const cancelCampaign = async (id) => {
    if (
      !confirm(
        "Stop this campaign? Anyone who's already received the email keeps it — this only stops any remaining, not-yet-sent recipients from being emailed."
      )
    ) {
      return;
    }
    setCancellingId(id);
    try {
      const res = await fetch(`/api/campaigns/${id}/cancel`, { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success('Campaign cancelled — no further emails will be sent');
        fetchHistory();
      } else {
        toast.error(data.error || 'Failed to cancel');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setCancellingId(null);
    }
  };

  useEffect(() => {
    fetchHistory();
    fetchTemplates();
    fetchSubscribers();
  }, []);

  // Refetch the recipient count whenever the chosen source changes
  // (this also covers the initial mount, since it runs immediately too).
  useEffect(() => {
    fetchRecipientCount(recipientSource);
  }, [recipientSource]);

  // Poll while a campaign is still sending, so counts update live.
  useEffect(() => {
    if (!campaigns.some((c) => c.status === 'sending')) return;
    const interval = setInterval(fetchHistory, 3000);
    return () => clearInterval(interval);
  }, [campaigns]);

  const submit = async (e) => {
    e.preventDefault();

    if (!confirming) {
      setConfirming(true);
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: recipientSource }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success(`Campaign started — sending to ${data.data.recipientCount} recipients`);
        setForm({ subject: '', message: '', isHtml: false });
        setSelectedTemplateId('');
        setConfirming(false);
        fetchHistory();
        driveCampaign(data.data._id);
      } else {
        toast.error(data.error || 'Failed to start campaign');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className='p-6 max-w-3xl'>
      <div className='mb-6'>
        <h1 className='text-3xl font-extrabold text-gray-900'>Email Campaigns</h1>
        <p className='text-gray-500 mt-1'>
          Send an email to every unique customer email across all lead types (Contact, Finance,
          Insurance, Service, On-Road Price).
        </p>
      </div>

      <div className='mb-6'>
        <p className='flex items-center gap-1.5 text-sm font-medium text-gray-600 mb-3'>
          <FileText size={16} className='text-indigo-600' />
          Start from a template
        </p>
        {templatesLoading ? (
          <div className='flex gap-2'>
            {[...Array(3)].map((_, i) => (
              <div key={i} className='h-9 w-32 rounded-lg bg-gray-100 animate-pulse' />
            ))}
          </div>
        ) : templates.length === 0 ? (
          <p className='text-sm text-gray-400'>No templates yet — save your message below to create one.</p>
        ) : (
          <div className='flex flex-wrap gap-2'>
            {templates.map((t) => (
              <div key={t._id} className='relative group'>
                <button
                  type='button'
                  onClick={() => applyTemplate(t._id === selectedTemplateId ? '' : t._id)}
                  className={`pr-7 pl-3 py-2 rounded-lg text-sm font-medium border transition ${
                    selectedTemplateId === t._id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                  }`}
                >
                  {t.name}
                </button>
                <button
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteTemplate(t._id);
                  }}
                  className={`absolute right-1.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition ${
                    selectedTemplateId === t._id ? 'text-white/70 hover:text-white' : 'text-gray-400 hover:text-red-500'
                  }`}
                  aria-label={`Delete ${t.name} template`}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-8'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Users size={16} className='text-indigo-600' />
            <h2 className='font-semibold text-gray-900'>Uploaded Email List</h2>
            <span className='text-xs font-medium text-gray-400'>
              {subscribersLoading ? '...' : `${subscriberCount} email${subscriberCount === 1 ? '' : 's'}`}
            </span>
          </div>
          {subscriberCount > 0 && (
            <button
              type='button'
              onClick={() => setShowSubscriberList((s) => !s)}
              className='inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700'
            >
              {showSubscriberList ? 'Hide list' : 'View list'}
              {showSubscriberList ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          )}
        </div>
        <p className='text-xs text-gray-400 mt-1 mb-4'>
          Bulk-upload an .xlsx/.xls/.csv file of email addresses, or add one at a time — this list is
          separate from your lead forms and can be targeted on its own or combined ("Both Combined" above).
        </p>

        <div className='flex flex-wrap items-center gap-2'>
          <label
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border cursor-pointer transition ${
              uploading
                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
            }`}
          >
            {uploading ? <Loader2 size={14} className='animate-spin' /> : <Upload size={14} />}
            {uploading ? 'Uploading...' : 'Upload Excel/CSV'}
            <input
              type='file'
              accept='.xlsx,.xls,.csv'
              className='hidden'
              disabled={uploading}
              onChange={handleFileUpload}
            />
          </label>

          <div className='flex items-center gap-2'>
            <input
              type='email'
              className={inputClass + ' mt-0 w-56'}
              placeholder='Add one email...'
              value={newSubscriberEmail}
              onChange={(e) => setNewSubscriberEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSubscriberManually())}
            />
            <button
              type='button'
              onClick={addSubscriberManually}
              disabled={addingSubscriber}
              className='inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-gray-800 text-white hover:bg-gray-900 disabled:opacity-50 shrink-0'
            >
              {addingSubscriber ? <Loader2 size={14} className='animate-spin' /> : <UserPlus size={14} />}
              Add
            </button>
          </div>

          {subscriberCount > 0 && (
            <button
              type='button'
              onClick={clearAllSubscribers}
              className='ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-700'
            >
              <Trash2 size={13} /> Clear all
            </button>
          )}
        </div>

        {showSubscriberList && (
          <div className='mt-4 border border-gray-100 rounded-lg max-h-64 overflow-y-auto'>
            {subscribers.length === 0 ? (
              <p className='text-sm text-gray-400 text-center py-6'>No emails yet.</p>
            ) : (
              <table className='w-full text-sm'>
                <tbody className='divide-y divide-gray-100'>
                  {subscribers.map((s) => (
                    <tr key={s._id} className='hover:bg-gray-50'>
                      <td className='px-3 py-2 text-gray-700'>{s.email}</td>
                      <td className='px-3 py-2 text-gray-400 text-xs w-20'>{s.source}</td>
                      <td className='px-3 py-2 text-right w-10'>
                        <button
                          type='button'
                          onClick={() => deleteSubscriber(s._id)}
                          className='text-gray-300 hover:text-red-500'
                          aria-label={`Remove ${s.email}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {subscriberCount > subscribers.length && (
              <p className='text-xs text-gray-400 text-center py-2 border-t border-gray-100'>
                Showing first {subscribers.length} of {subscriberCount}
              </p>
            )}
          </div>
        )}
      </div>

      <form onSubmit={submit} className='bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-8'>
        <div className='flex items-center gap-2 mb-5 text-sm font-medium text-gray-600'>
          <Users size={16} className='text-indigo-600' />
          {countLoading ? (
            <span className='inline-flex items-center gap-1.5 text-gray-400'>
              <Loader2 size={14} className='animate-spin' /> Counting recipients...
            </span>
          ) : (
            <span>
              Will send to <strong className='text-gray-900'>{recipientCount ?? 0}</strong> unique
              email{recipientCount === 1 ? '' : 's'}
            </span>
          )}
          <button
            type='button'
            onClick={() => fetchRecipientCount()}
            className='text-gray-400 hover:text-gray-600 transition'
            aria-label='Refresh recipient count'
          >
            <RefreshCw size={13} />
          </button>
        </div>

        <div className='flex gap-2 mb-5'>
          {SOURCE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type='button'
              onClick={() => setRecipientSource(opt.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                recipientSource === opt.value
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className='space-y-4'>
          <div>
            <label className='block text-sm font-medium'>Subject</label>
            <input
              required
              className={inputClass}
              value={form.subject}
              onChange={(e) => {
                setForm((f) => ({ ...f, subject: e.target.value }));
                setConfirming(false);
                setSelectedTemplateId('');
              }}
              placeholder='e.g. New Ashok Leyland Bada Dost — Special Offers This Month'
            />
          </div>
          <div>
            <div className='flex items-center justify-between'>
              <label className='block text-sm font-medium'>
                {form.isHtml ? 'HTML Source' : 'Message'}
              </label>
              <div className='flex items-center gap-3'>
                <label className='flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer select-none'>
                  <input
                    type='checkbox'
                    checked={form.isHtml}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, isHtml: e.target.checked }));
                      setConfirming(false);
                    }}
                  />
                  Full HTML email
                </label>
                {form.isHtml && (
                  <button
                    type='button'
                    onClick={() => setShowPreview((p) => !p)}
                    className='inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800'
                  >
                    {showPreview ? <Code2 size={12} /> : <Eye size={12} />}
                    {showPreview ? 'Edit source' : 'Preview'}
                  </button>
                )}
              </div>
            </div>

            {form.isHtml && showPreview ? (
              <div className='mt-1 border border-gray-300 rounded-lg overflow-hidden bg-gray-50'>
                <iframe
                  title='Email preview'
                  srcDoc={form.message}
                  className='w-full bg-white'
                  style={{ height: 480 }}
                  sandbox=''
                />
              </div>
            ) : (
              <textarea
                required
                rows={form.isHtml ? 14 : 8}
                className={`${inputClass} ${form.isHtml ? 'font-mono text-xs' : ''}`}
                value={form.message}
                onChange={(e) => {
                  setForm((f) => ({ ...f, message: e.target.value }));
                  setConfirming(false);
                  setSelectedTemplateId('');
                }}
                placeholder={
                  form.isHtml ? 'Paste your full HTML email here...' : 'Write your campaign message here...'
                }
              />
            )}
          </div>

          {saveTemplateOpen ? (
            <div className='flex items-center gap-2'>
              <input
                autoFocus
                className={inputClass + ' mt-0'}
                placeholder='Template name, e.g. "Diwali Offer"'
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
              />
              <button
                type='button'
                onClick={saveAsTemplate}
                disabled={savingTemplate}
                className='inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 shrink-0'
              >
                {savingTemplate ? <Loader2 size={14} className='animate-spin' /> : <Save size={14} />}
                Save
              </button>
              <button
                type='button'
                onClick={() => {
                  setSaveTemplateOpen(false);
                  setTemplateName('');
                }}
                className='p-2 text-gray-400 hover:text-gray-600 shrink-0'
                aria-label='Cancel'
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <button
              type='button'
              onClick={() => setSaveTemplateOpen(true)}
              disabled={!form.subject.trim() || !form.message.trim()}
              className='inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed'
            >
              <Save size={14} /> Save this as a new template
            </button>
          )}

          <div className='border-t border-gray-100 pt-4'>
            <label className='block text-sm font-medium mb-1'>Send a test email</label>
            <p className='text-xs text-gray-400 mb-2'>
              See exactly how this renders in a real inbox before sending to everyone.
            </p>
            <div className='flex items-center gap-2'>
              <input
                type='email'
                className={inputClass + ' mt-0'}
                placeholder='your.email@example.com'
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
              />
              <button
                type='button'
                onClick={sendTestEmail}
                disabled={sendingTest || !form.subject.trim() || !form.message.trim()}
                className='inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-gray-800 text-white hover:bg-gray-900 disabled:opacity-50 shrink-0'
              >
                {sendingTest ? <Loader2 size={14} className='animate-spin' /> : <Mail size={14} />}
                Send Test
              </button>
            </div>
          </div>
        </div>

        {confirming && (
          <div className='mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800'>
            This will email <strong>{recipientCount ?? 0} real customers</strong> — already-sent emails
            can&apos;t be recalled, though you can stop any remaining ones from Campaign History below.
            Sending happens in the background while this tab stays open; large lists take a few minutes.
            Click <strong>Confirm &amp; Send</strong> below to proceed, or change any field to cancel.
          </div>
        )}

        <button
          type='submit'
          disabled={sending || !recipientCount}
          className={`w-full mt-4 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold disabled:opacity-50 transition shadow-sm ${
            confirming ? 'bg-amber-600 text-white hover:bg-amber-700' : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {sending && <Loader2 size={18} className='animate-spin' />}
          <Send size={16} />
          {sending ? 'Starting...' : confirming ? 'Confirm & Send' : 'Review & Send'}
        </button>
      </form>

      <div>
        <h2 className='font-semibold text-lg text-gray-900 mb-3'>Campaign History</h2>
        {loadingHistory ? (
          <div className='flex items-center justify-center py-12 text-gray-400'>
            <Loader2 className='animate-spin mr-2' /> Loading...
          </div>
        ) : campaigns.length === 0 ? (
          <p className='text-center text-sm text-gray-400 py-12 bg-white rounded-xl border border-gray-200'>
            No campaigns sent yet.
          </p>
        ) : (
          <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
            <table className='w-full text-sm'>
              <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
                <tr>
                  <th className='text-left px-4 py-3'>Subject</th>
                  <th className='text-left px-4 py-3'>Source</th>
                  <th className='text-left px-4 py-3'>Sent / Failed</th>
                  <th className='text-left px-4 py-3'>Status</th>
                  <th className='text-left px-4 py-3'>Date</th>
                  <th className='text-left px-4 py-3'></th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-100'>
                {campaigns.map((c) => {
                  const meta = STATUS_META[c.status] || STATUS_META.sending;
                  const StatusIcon = meta.icon;
                  return (
                    <tr key={c._id} className='hover:bg-gray-50'>
                      <td className='px-4 py-3 font-medium text-gray-800 max-w-[240px] truncate'>
                        {c.subject}
                      </td>
                      <td className='px-4 py-3 text-gray-500 capitalize'>
                        {SOURCE_OPTIONS.find((o) => o.value === c.source)?.label || c.source || 'Leads'}
                      </td>
                      <td className='px-4 py-3 text-gray-500'>
                        {c.sentCount} / {c.recipientCount}
                        {c.failedCount > 0 && (
                          <span className='text-red-500'> ({c.failedCount} failed)</span>
                        )}
                      </td>
                      <td className='px-4 py-3'>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${meta.className}`}
                        >
                          <StatusIcon size={12} /> {meta.label}
                        </span>
                      </td>
                      <td className='px-4 py-3 text-gray-500'>
                        {new Date(c.createdAt).toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className='px-4 py-3 text-right'>
                        {c.status === 'sending' && (
                          <button
                            type='button'
                            onClick={() => cancelCampaign(c._id)}
                            disabled={cancellingId === c._id}
                            className='inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700 disabled:opacity-50'
                          >
                            {cancellingId === c._id ? (
                              <Loader2 size={12} className='animate-spin' />
                            ) : (
                              <StopCircle size={12} />
                            )}
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
