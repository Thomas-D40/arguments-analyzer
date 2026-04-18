// Color maps for source types and content depth — display strings live in i18n locales

export const SOURCE_TYPE_COLORS = {
  academic:    'bg-blue-900 text-blue-200',
  news:        'bg-yellow-900 text-yellow-200',
  fact_check:  'bg-green-900 text-green-200',
  statistical: 'bg-purple-900 text-purple-200',
  unknown:     'bg-slate-700 text-slate-300',
};

export const CONTENT_DEPTH_COLORS = {
  full_text: 'bg-emerald-900 text-emerald-200',
  abstract:  'bg-slate-700 text-slate-300',
  snippet:   'bg-slate-700 text-slate-300',
};

export const BALANCE_LABEL_COLORS = {
  'Mostly supporting evidence found':                  'text-emerald-400',
  'More supporting than contradicting evidence found': 'text-emerald-300',
  'Mixed evidence found':                              'text-yellow-400',
  'Mostly contradicting evidence found':               'text-red-400',
  'Insufficient sources found':                        'text-slate-400',
};
