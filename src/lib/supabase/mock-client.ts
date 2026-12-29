import type { SupabaseClient } from '@supabase/supabase-js'

export function isOfflineMockMode(): boolean {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  return key === 'placeholder-no-supabase'
}

const now = new Date()
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600_000).toISOString()
const minsAgo = (m: number) => new Date(now.getTime() - m * 60_000).toISOString()
const hoursFromNow = (h: number) => new Date(now.getTime() + h * 3600_000).toISOString()

const DEMO_USER_ID = '00000000-0000-4000-8000-000000000001'
const DEMO_ACCOUNT_ID = '00000000-0000-4000-8000-000000000010'

const MOCK_USER = {
  id: DEMO_USER_ID,
  aud: 'authenticated',
  role: 'authenticated',
  email: 'demo@wacrm.local',
  email_confirmed_at: hoursAgo(240),
  phone: '',
  confirmed_at: hoursAgo(240),
  last_sign_in_at: minsAgo(5),
  app_metadata: { provider: 'email', providers: ['email'] },
  user_metadata: { full_name: 'Aykut Demirören' },
  identities: [],
  created_at: hoursAgo(240),
  updated_at: minsAgo(5),
}

const MOCK_SESSION = {
  access_token: 'mock-access-token',
  refresh_token: 'mock-refresh-token',
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  token_type: 'bearer',
  user: MOCK_USER,
}

const MOCK_PROFILES = [
  {
    id: DEMO_USER_ID,
    user_id: DEMO_USER_ID,
    full_name: 'Aykut Demirören',
    email: 'demo@wacrm.local',
    avatar_url: null,
    role: 'Yönetici',
    beta_features: [],
    account_id: DEMO_ACCOUNT_ID,
    account_role: 'owner',
    presence: 'online',
    last_seen_at: minsAgo(1),
    created_at: hoursAgo(240),
  },
  {
    id: '00000000-0000-4000-8000-000000000002',
    user_id: '00000000-0000-4000-8000-000000000002',
    full_name: 'Selin Kaya',
    email: 'selin@wacrm.local',
    avatar_url: null,
    role: 'Satış Temsilcisi',
    beta_features: [],
    account_id: DEMO_ACCOUNT_ID,
    account_role: 'agent',
    presence: 'online',
    last_seen_at: minsAgo(3),
    created_at: hoursAgo(200),
  },
  {
    id: '00000000-0000-4000-8000-000000000003',
    user_id: '00000000-0000-4000-8000-000000000003',
    full_name: 'Mert Yılmaz',
    email: 'mert@wacrm.local',
    avatar_url: null,
    role: 'Destek Uzmanı',
    beta_features: [],
    account_id: DEMO_ACCOUNT_ID,
    account_role: 'agent',
    presence: 'away',
    last_seen_at: minsAgo(25),
    created_at: hoursAgo(180),
  },
]

const MOCK_ACCOUNTS = [
  {
    id: DEMO_ACCOUNT_ID,
    name: 'Wacrm Demo Çalışma Alanı',
    default_currency: 'TRY',
    created_at: hoursAgo(240),
  },
]

const MOCK_CONTACTS = [
  {
    id: 'c-1',
    account_id: DEMO_ACCOUNT_ID,
    user_id: DEMO_USER_ID,
    name: 'Ahmet Yılmaz',
    phone: '+905321112233',
    email: 'ahmet@ornek.com',
    company: 'Yılmaz Lojistik',
    tags: ['VIP', 'Sıcak Lead'],
    notes: 'Kurumsal paket teklifi bekliyor.',
    avatar_url: null,
    created_at: hoursAgo(48),
    updated_at: minsAgo(12),
  },
  {
    id: 'c-2',
    account_id: DEMO_ACCOUNT_ID,
    user_id: DEMO_USER_ID,
    name: 'Zeynep Arslan',
    phone: '+905332223344',
    email: 'zeynep@arslandesign.com',
    company: 'Arslan Tasarım',
    tags: ['Demo'],
    notes: 'Yarın 14:00 demo görüşmesi.',
    avatar_url: null,
    created_at: hoursAgo(36),
    updated_at: minsAgo(28),
  },
  {
    id: 'c-3',
    account_id: DEMO_ACCOUNT_ID,
    user_id: DEMO_USER_ID,
    name: 'Emre Çelik',
    phone: '+905353334455',
    email: 'emre@celikteknoloji.com',
    company: 'Çelik Teknoloji',
    tags: ['Müşteri'],
    notes: 'Yıllık abonelik yenileme.',
    avatar_url: null,
    created_at: hoursAgo(72),
    updated_at: hoursAgo(2),
  },
  {
    id: 'c-4',
    account_id: DEMO_ACCOUNT_ID,
    user_id: DEMO_USER_ID,
    name: 'Elif Şahin',
    phone: '+905364445566',
    email: 'elif@sahinklinik.com',
    company: 'Şahin Klinik',
    tags: ['Yeni'],
    notes: 'WhatsApp otomasyon entegrasyonu soruyor.',
    avatar_url: null,
    created_at: hoursAgo(12),
    updated_at: minsAgo(45),
  },
]

const MOCK_CONVERSATIONS = [
  {
    id: 'conv-1',
    account_id: DEMO_ACCOUNT_ID,
    contact_id: 'c-1',
    contacts: MOCK_CONTACTS[0],
    contact: MOCK_CONTACTS[0],
    status: 'open',
    unread_count: 2,
    assigned_agent_id: DEMO_USER_ID,
    last_message_text: 'Merhaba, kurumsal paket fiyat teklifini paylaşabilir misiniz?',
    last_message_at: minsAgo(8),
    window_expires_at: hoursFromNow(22),
    created_at: hoursAgo(48),
    updated_at: minsAgo(8),
  },
  {
    id: 'conv-2',
    account_id: DEMO_ACCOUNT_ID,
    contact_id: 'c-2',
    contacts: MOCK_CONTACTS[1],
    contact: MOCK_CONTACTS[1],
    status: 'open',
    unread_count: 1,
    assigned_agent_id: '00000000-0000-4000-8000-000000000002',
    last_message_text: 'Yarın saat 14:00 bizim için uygun, teşekkürler.',
    last_message_at: minsAgo(25),
    window_expires_at: hoursFromNow(18),
    created_at: hoursAgo(36),
    updated_at: minsAgo(25),
  },
  {
    id: 'conv-3',
    account_id: DEMO_ACCOUNT_ID,
    contact_id: 'c-4',
    contacts: MOCK_CONTACTS[3],
    contact: MOCK_CONTACTS[3],
    status: 'open',
    unread_count: 1,
    assigned_agent_id: null,
    last_message_text: 'Randevu hatırlatma botunu nasıl kurabiliriz?',
    last_message_at: minsAgo(42),
    window_expires_at: hoursFromNow(2),
    created_at: hoursAgo(12),
    updated_at: minsAgo(42),
  },
]

const MOCK_MESSAGES = [
  {
    id: 'm-1',
    account_id: DEMO_ACCOUNT_ID,
    conversation_id: 'conv-1',
    conversations: { contact_id: 'c-1', contacts: MOCK_CONTACTS[0] },
    sender_type: 'customer',
    content_type: 'text',
    content_text: 'Merhaba, kurumsal paket fiyat teklifini paylaşabilir misiniz?',
    status: 'delivered',
    created_at: minsAgo(8),
  },
  {
    id: 'm-2',
    account_id: DEMO_ACCOUNT_ID,
    conversation_id: 'conv-2',
    conversations: { contact_id: 'c-2', contacts: MOCK_CONTACTS[1] },
    sender_type: 'customer',
    content_type: 'text',
    content_text: 'Yarın saat 14:00 bizim için uygun, teşekkürler.',
    status: 'read',
    created_at: minsAgo(25),
  },
  {
    id: 'm-3',
    account_id: DEMO_ACCOUNT_ID,
    conversation_id: 'conv-3',
    conversations: { contact_id: 'c-4', contacts: MOCK_CONTACTS[3] },
    sender_type: 'customer',
    content_type: 'text',
    content_text: 'Randevu hatırlatma botunu nasıl kurabiliriz?',
    status: 'delivered',
    created_at: minsAgo(42),
  },
]

const MOCK_PIPELINES = [
  {
    id: 'pipe-1',
    account_id: DEMO_ACCOUNT_ID,
    name: 'Satış Hunisi',
    is_default: true,
    created_at: hoursAgo(200),
  },
]

const MOCK_STAGES = [
  { id: 'st-1', pipeline_id: 'pipe-1', name: 'Yeni Lead', color: '#6366f1', position: 0 },
  { id: 'st-2', pipeline_id: 'pipe-1', name: 'Demo Planlandı', color: '#3b82f6', position: 1 },
  { id: 'st-3', pipeline_id: 'pipe-1', name: 'Teklif Gönderildi', color: '#f59e0b', position: 2 },
  { id: 'st-4', pipeline_id: 'pipe-1', name: 'Kazanıldı', color: '#10b981', position: 3 },
]

const MOCK_DEALS = [
  {
    id: 'd-1',
    account_id: DEMO_ACCOUNT_ID,
    pipeline_id: 'pipe-1',
    stage_id: 'st-3',
    stage: MOCK_STAGES[2],
    contact_id: 'c-1',
    contact: MOCK_CONTACTS[0],
    title: 'Yılmaz Lojistik — Yıllık CRM',
    value: 48000,
    currency: 'TRY',
    status: 'open',
    created_at: hoursAgo(40),
    updated_at: minsAgo(30),
  },
  {
    id: 'd-2',
    account_id: DEMO_ACCOUNT_ID,
    pipeline_id: 'pipe-1',
    stage_id: 'st-2',
    stage: MOCK_STAGES[1],
    contact_id: 'c-2',
    contact: MOCK_CONTACTS[1],
    title: 'Arslan Tasarım — Ekip Paketi',
    value: 24000,
    currency: 'TRY',
    status: 'open',
    created_at: hoursAgo(30),
    updated_at: hoursAgo(1),
  },
  {
    id: 'd-3',
    account_id: DEMO_ACCOUNT_ID,
    pipeline_id: 'pipe-1',
    stage_id: 'st-4',
    stage: MOCK_STAGES[3],
    contact_id: 'c-3',
    contact: MOCK_CONTACTS[2],
    title: 'Çelik Teknoloji — Yenileme',
    value: 65000,
    currency: 'TRY',
    status: 'won',
    created_at: hoursAgo(70),
    updated_at: hoursAgo(4),
  },
]

const MOCK_BROADCASTS = [
  {
    id: 'b-1',
    account_id: DEMO_ACCOUNT_ID,
    name: 'Aralık Kampanya Duyurusu',
    status: 'sent',
    total_recipients: 240,
    delivered_count: 232,
    read_count: 184,
    failed_count: 8,
    created_at: hoursAgo(18),
  },
]

const MOCK_AUTOMATIONS = [
  {
    id: 'auto-1',
    account_id: DEMO_ACCOUNT_ID,
    name: 'Hoş Geldin Karşılama',
    trigger_event: 'new_conversation',
    is_active: true,
    run_count: 142,
    created_at: hoursAgo(150),
  },
]

const MOCK_AUTOMATION_LOGS = [
  {
    id: 'al-1',
    account_id: DEMO_ACCOUNT_ID,
    automation_id: 'auto-1',
    automation: { name: 'Hoş Geldin Karşılama' },
    contact: MOCK_CONTACTS[3],
    trigger_event: 'new_conversation',
    status: 'success',
    created_at: minsAgo(40),
  },
]

const globalForMock = globalThis as unknown as {
  __wacrmMockTables?: Record<string, Record<string, unknown>[]>
}

const MOCK_TABLES: Record<string, Record<string, unknown>[]> =
  globalForMock.__wacrmMockTables ??
  (globalForMock.__wacrmMockTables = {
    profiles: MOCK_PROFILES,
    accounts: MOCK_ACCOUNTS,
    contacts: MOCK_CONTACTS,
    conversations: MOCK_CONVERSATIONS,
    messages: MOCK_MESSAGES,
    pipelines: MOCK_PIPELINES,
    pipeline_stages: MOCK_STAGES,
    deals: MOCK_DEALS,
    broadcasts: MOCK_BROADCASTS,
    automations: MOCK_AUTOMATIONS,
    automation_logs: MOCK_AUTOMATION_LOGS,
    flows: [],
    flow_nodes: [],
    flow_runs: [],
    message_templates: [],
    notifications: [],
    tags: [
      { id: 't-1', name: 'VIP', color: '#f59e0b' },
      { id: 't-2', name: 'Sıcak Lead', color: '#ef4444' },
      { id: 't-3', name: 'Demo', color: '#3b82f6' },
      { id: 't-4', name: 'Müşteri', color: '#10b981' },
    ],
    quick_replies: [],
    whatsapp_config: [],
    api_keys: [],
    webhook_endpoints: [],
    ai_knowledge: [],
  })

function buildDashboardOverview(days = 7, timeZone = 'Europe/Istanbul') {
  const unit = days === 1 ? 'hour' : 'day'
  const count = days === 1 ? 24 : days
  const series = Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getTime() - (count - 1 - i) * (unit === 'hour' ? 3600_000 : 86400_000))
    const isoDate = d.toISOString().slice(0, 10)
    const hh = String(d.getHours()).padStart(2, '0')
    return {
      t: unit === 'hour' ? `${isoDate}T${hh}:00` : isoDate,
      incoming: 18 + ((i * 7) % 25),
      outgoing: 22 + ((i * 5) % 28),
      newConversations: 4 + (i % 6),
      resolved: 3 + ((i + 1) % 5),
      dealsWon: i % 3 === 0 ? 1 : 0,
    }
  })

  return {
    generatedAt: now.toISOString(),
    timeZone,
    days,
    unit,
    periodStart: hoursAgo(days * 24),
    previousStart: hoursAgo(days * 48),
    previousEnd: hoursAgo(days * 24),
    replyTargetMinutes: 15,
    attention: {
      waiting: 3,
      oldestWaitingSince: minsAgo(42),
      waitingOverTarget: 1,
      unassigned: 1,
      windowsClosing: 1,
      failed: 0,
      failedMessages: [],
      queue: [
        {
          conversationId: 'conv-3',
          contactName: 'Elif Şahin',
          contactPhone: '+905364445566',
          avatarUrl: null,
          preview: 'Randevu hatırlatma botunu nasıl kurabiliriz?',
          waitingSince: minsAgo(42),
          windowClosesAt: hoursFromNow(2),
          assignedAgentId: null,
          handedOff: false,
        },
        {
          conversationId: 'conv-1',
          contactName: 'Ahmet Yılmaz',
          contactPhone: '+905321112233',
          avatarUrl: null,
          preview: 'Merhaba, kurumsal paket fiyat teklifini paylaşabilir misiniz?',
          waitingSince: minsAgo(8),
          windowClosesAt: hoursFromNow(22),
          assignedAgentId: DEMO_USER_ID,
          handedOff: false,
        },
      ],
    },
    replies: {
      medianHuman: 4.5,
      medianHumanPrevious: 6.2,
      team: [
        {
          userId: DEMO_USER_ID,
          name: 'Aykut Demirören',
          avatarUrl: null,
          role: 'Yönetici',
          presence: 'online',
          lastSeenAt: minsAgo(1),
          open: 4,
          replies: 38,
          medianMinutes: 3.8,
        },
        {
          userId: '00000000-0000-4000-8000-000000000002',
          name: 'Selin Kaya',
          avatarUrl: null,
          role: 'Satış Temsilcisi',
          presence: 'online',
          lastSeenAt: minsAgo(3),
          open: 6,
          replies: 52,
          medianMinutes: 4.9,
        },
        {
          userId: '00000000-0000-4000-8000-000000000003',
          name: 'Mert Yılmaz',
          avatarUrl: null,
          role: 'Destek Uzmanı',
          presence: 'away',
          lastSeenAt: minsAgo(25),
          open: 2,
          replies: 24,
          medianMinutes: 5.4,
        },
      ],
      ai: { replies: 64, medianMinutes: 0.2 },
    },
    volume: {
      series,
      hourly: [2, 1, 0, 0, 1, 2, 4, 8, 14, 22, 28, 31, 26, 24, 29, 34, 30, 21, 15, 11, 8, 6, 4, 3],
    },
    kpis: {
      newConversations: 42,
      newConversationsPrevious: 35,
      resolved: 38,
      resolvedPrevious: 31,
      dealsWon: 5,
      dealsWonPrevious: 3,
      dealsWonValue: 137000,
      broadcastDelivered: 232,
      broadcastRead: 184,
      broadcastDeliveredPrevious: 190,
      broadcastReadPrevious: 142,
    },
    pipeline: {
      pipelines: [{ id: 'pipe-1', name: 'Satış Hunisi' }],
      stages: [
        { id: 'st-1', pipelineId: 'pipe-1', name: 'Yeni Lead', color: '#6366f1', dealCount: 4, totalValue: 72000 },
        { id: 'st-2', pipelineId: 'pipe-1', name: 'Demo Planlandı', color: '#3b82f6', dealCount: 3, totalValue: 84000 },
        { id: 'st-3', pipelineId: 'pipe-1', name: 'Teklif Gönderildi', color: '#f59e0b', dealCount: 2, totalValue: 96000 },
        { id: 'st-4', pipelineId: 'pipe-1', name: 'Kazanıldı', color: '#10b981', dealCount: 5, totalValue: 137000 },
      ],
      stats: [
        { pipelineId: 'pipe-1', won: 5, lost: 1, avgDaysToWin: 6.4, idleDeals: 1 },
      ],
    },
    campaigns: {
      latestBroadcast: {
        id: 'b-1',
        name: 'Aralık Kampanya Duyurusu',
        status: 'sent',
        at: hoursAgo(18),
        recipients: 240,
        delivered: 232,
        read: 184,
        replied: 39,
        failed: 8,
      },
      automationRuns: 142,
      automationFailed: 0,
      flowFailed: 0,
      topFailingFlow: null,
      templatesApproved: 6,
      templatesRejected: 0,
    },
    setup: {
      whatsappConnected: true,
      hasContacts: true,
      hasApprovedTemplate: true,
      memberCount: 3,
      hasConversations: true,
    },
  }
}

function createQueryBuilder(table: string) {
  let rows = [...(MOCK_TABLES[table] ?? [])]
  let singleMode: 'none' | 'single' | 'maybeSingle' = 'none'
  let headOnly = false
  let countMode = false
  let pendingUpdate: Record<string, unknown> | null = null
  let pendingDelete = false
  let executed = false

  const execute = () => {
    if (!executed) {
      executed = true
      if (pendingUpdate) {
        const ids = new Set(rows.map((r) => r.id))
        const updatedAt = new Date().toISOString()
        if (MOCK_TABLES[table]) {
          MOCK_TABLES[table] = MOCK_TABLES[table].map((r) =>
            ids.has(r.id) ? { ...r, ...pendingUpdate, updated_at: updatedAt } : r,
          )
        }
        rows = rows.map((r) => ({ ...r, ...pendingUpdate, updated_at: updatedAt }))
      } else if (pendingDelete) {
        const ids = new Set(rows.map((r) => r.id))
        if (MOCK_TABLES[table]) {
          MOCK_TABLES[table] = MOCK_TABLES[table].filter((r) => !ids.has(r.id))
        }
        rows = []
      }
    }
    if (singleMode === 'single' || singleMode === 'maybeSingle') {
      return { data: rows[0] ?? null, error: null, count: countMode ? rows.length : null }
    }
    return {
      data: headOnly ? null : rows,
      error: null,
      count: countMode ? rows.length : rows.length,
    }
  }

  const builder: Record<string, unknown> = {
    select(_cols?: string, opts?: { count?: string; head?: boolean }) {
      if (opts?.head) headOnly = true
      if (opts?.count) countMode = true
      return builder
    },
    insert(payload: Record<string, unknown> | Record<string, unknown>[]) {
      const items = Array.isArray(payload) ? payload : [payload]
      const nowIso = new Date().toISOString()
      const created = items.map((item, idx) => ({
        id: (item.id as string | undefined) ?? `mock-${Date.now()}-${idx}`,
        created_at: nowIso,
        updated_at: nowIso,
        ...item,
      }))
      if (!MOCK_TABLES[table]) MOCK_TABLES[table] = []
      MOCK_TABLES[table].unshift(...created)
      rows = created
      return builder
    },
    update(payload: Record<string, unknown>) {
      pendingUpdate = payload
      return builder
    },
    upsert(payload: Record<string, unknown> | Record<string, unknown>[]) {
      const items = Array.isArray(payload) ? payload : [payload]
      if (!MOCK_TABLES[table]) MOCK_TABLES[table] = []
      for (const item of items) {
        const idx = MOCK_TABLES[table].findIndex((r) => r.id && r.id === item.id)
        if (idx >= 0) MOCK_TABLES[table][idx] = { ...MOCK_TABLES[table][idx], ...item }
        else MOCK_TABLES[table].unshift(item)
      }
      rows = items
      return builder
    },
    delete() {
      pendingDelete = true
      return builder
    },
    eq(col: string, val: unknown) {
      rows = rows.filter((r) => r[col] === val)
      return builder
    },
    neq(col: string, val: unknown) {
      rows = rows.filter((r) => r[col] !== val)
      return builder
    },
    in(col: string, vals: unknown[]) {
      rows = rows.filter((r) => vals.includes(r[col]))
      return builder
    },
    is(col: string, val: unknown) {
      rows = rows.filter((r) => (r[col] ?? null) === val)
      return builder
    },
    gt() { return builder },
    gte() { return builder },
    lt() { return builder },
    lte() { return builder },
    like() { return builder },
    ilike() { return builder },
    contains() { return builder },
    containedBy() { return builder },
    or() { return builder },
    and() { return builder },
    not() { return builder },
    filter() { return builder },
    match() { return builder },
    order() { return builder },
    limit(n: number) {
      rows = rows.slice(0, n)
      return builder
    },
    range(from: number, to: number) {
      rows = rows.slice(from, to + 1)
      return builder
    },
    single() {
      singleMode = 'single'
      return builder
    },
    maybeSingle() {
      singleMode = 'maybeSingle'
      return builder
    },
    returns() { return builder },
    abortSignal() { return builder },
    throwOnError() { return builder },
    then(resolve: (value: unknown) => unknown, reject?: (reason: unknown) => unknown) {
      return Promise.resolve(execute()).then(resolve, reject)
    },
    catch(reject: (reason: unknown) => unknown) {
      return Promise.resolve(execute()).catch(reject)
    },
    finally(cb: () => void) {
      return Promise.resolve(execute()).finally(cb)
    },
  }

  return builder
}

function createChannel() {
  const ch: Record<string, unknown> = {
    on() { return ch },
    subscribe(cb?: (status: string) => void) {
      if (cb) setTimeout(() => cb('SUBSCRIBED'), 0)
      return ch
    },
    unsubscribe() { return Promise.resolve('ok') },
    track() { return Promise.resolve('ok') },
    untrack() { return Promise.resolve('ok') },
    presenceState() { return {} },
  }
  return ch
}

export function createMockClient(): SupabaseClient {
  const client = {
    auth: {
      getUser: async () => ({ data: { user: MOCK_USER }, error: null }),
      getSession: async () => ({ data: { session: MOCK_SESSION }, error: null }),
      signInWithPassword: async () => ({
        data: { user: MOCK_USER, session: MOCK_SESSION },
        error: null,
      }),
      signOut: async () => ({ error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
      refreshSession: async () => ({
        data: { user: MOCK_USER, session: MOCK_SESSION },
        error: null,
      }),
    },
    from: (table: string) => createQueryBuilder(table),
    rpc: async (fn: string, params?: Record<string, unknown>) => {
      if (fn === 'dashboard_overview') {
        const days = typeof params?.p_days === 'number' ? params.p_days : 7
        const tz = typeof params?.p_tz === 'string' ? params.p_tz : 'Europe/Istanbul'
        return { data: buildDashboardOverview(days, tz), error: null }
      }
      return { data: [], error: null }
    },
    channel: () => createChannel(),
    removeChannel: async () => 'ok',
    removeAllChannels: async () => [],
    getChannels: () => [],
    storage: {
      from: () => ({
        getPublicUrl: (path: string) => ({ data: { publicUrl: path } }),
        createSignedUrl: async (path: string) => ({ data: { signedUrl: path }, error: null }),
        upload: async (path: string) => ({ data: { path }, error: null }),
        remove: async () => ({ data: [], error: null }),
        list: async () => ({ data: [], error: null }),
      }),
    },
  }

  return client as unknown as SupabaseClient
}
