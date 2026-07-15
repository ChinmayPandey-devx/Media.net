import React, { useState, useMemo } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Download, 
  FileText, 
  Lock, 
  LogOut, 
  ShieldAlert, 
  ShieldCheck, 
  Info,
  ChevronRight,
  BarChart,
  UploadCloud,
  ChevronLeft
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_DATA = {
  suspension: {
    date: 'Oct 24, 2026',
    trigger: 'Traffic quality flag — elevated bounce rate from non-Tier-1 geographies detected',
    caseNumber: 'MN-88421',
    expectedResponse: 'Oct 31, 2026'
  },
  earnings: {
    total: '$42,850.00',
    pending: '$4,120.50',
    pendingDate: 'Nov 15, 2026',
    email: 'publisher@example.com',
    history: [
      { month: 'Sep 2026', amount: '$12,450.00', status: 'Paid' },
      { month: 'Aug 2026', amount: '$14,200.00', status: 'Paid' },
      { month: 'Jul 2026', amount: '$12,079.50', status: 'Paid' },
    ]
  }
};

// --- COMPONENTS ---

const TabButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
      active 
        ? 'border-media-blue text-media-blue' 
        : 'border-transparent text-gray-500 hover:text-gray-800'
    }`}
  >
    {children}
  </button>
);

const Toggle = ({ checked, onChange, labelLeft, labelRight }) => (
  <div className="flex items-center space-x-4 bg-white px-4 py-2 rounded-md border border-gray-200">
    <span className={`text-sm font-medium ${!checked ? 'text-gray-900' : 'text-gray-400'}`}>{labelLeft}</span>
    <button
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
        checked ? 'bg-media-blue' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
    <span className={`text-sm font-medium ${checked ? 'text-media-blue' : 'text-gray-400'}`}>{labelRight}</span>
  </div>
);

// --- TAB 1: SUSPENSION TRANSPARENCY ---
const SuspensionTransparency = ({ isAfter }) => {
  // before state
  const [beforeState, setBeforeState] = useState('initial'); // 'initial', 'appealing', 'submitted'
  
  // after state
  const [afterState, setAfterState] = useState('suspended'); // 'suspended', 'review', 'resolved'

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Stat Line */}
      <div className="mb-6 bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-gray-500 mt-0.5" />
        <p className="text-sm text-gray-700">
          <strong className="font-semibold text-gray-900">Comparison:</strong> Before: suspension with no reason, appeal with no response. After: specific trigger, specific fix, guaranteed response window.
        </p>
      </div>

      {!isAfter ? (
        // BEFORE EXPERIENCE
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden min-h-[400px]">
          <div className="bg-red-50 border-b border-red-100 p-4">
            <h2 className="text-red-700 font-bold flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> Your account has been suspended
            </h2>
          </div>
          <div className="p-6">
            {beforeState === 'initial' && (
              <div className="max-w-md">
                <p className="text-gray-600 mb-6 text-sm">Your publisher account has been disabled due to a policy violation. Ad serving has been paused.</p>
                <button 
                  onClick={() => setBeforeState('appealing')}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded font-medium text-sm transition-colors"
                >
                  Appeal
                </button>
              </div>
            )}
            
            {beforeState === 'appealing' && (
              <div className="max-w-md animate-in fade-in duration-300">
                <h3 className="font-semibold text-gray-900 mb-4">Submit Appeal</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" className="w-full border border-gray-300 rounded p-2 text-sm" placeholder="Enter your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" className="w-full border border-gray-300 rounded p-2 text-sm" placeholder="Enter your email" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Message</label>
                    <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24" placeholder="Why should your account be reinstated?"></textarea>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setBeforeState('submitted')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium text-sm transition-colors"
                    >
                      Submit
                    </button>
                    <button 
                      onClick={() => setBeforeState('initial')}
                      className="text-gray-500 hover:text-gray-700 px-4 py-2 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {beforeState === 'submitted' && (
              <div className="max-w-md animate-in fade-in duration-300 text-center py-12">
                <div className="inline-flex bg-gray-100 p-3 rounded-full mb-4">
                  <CheckCircle className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">We're looking into it</h3>
                <p className="text-gray-500 text-sm">Your message has been sent. We will contact you if we need more information.</p>
                {/* Dead end */}
              </div>
            )}
          </div>
        </div>
      ) : (
        // AFTER EXPERIENCE
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden min-h-[400px]">
          {/* Header Banner - Color changes based on state */}
          <div className={`p-4 border-b transition-colors duration-500 flex items-center justify-between ${
            afterState === 'suspended' ? 'bg-red-50 border-red-200' :
            afterState === 'review' ? 'bg-amber-50 border-amber-200' :
            'bg-emerald-50 border-emerald-200'
          }`}>
            <h2 className={`font-bold flex items-center gap-2 ${
              afterState === 'suspended' ? 'text-red-700' :
              afterState === 'review' ? 'text-amber-700' :
              'text-emerald-700'
            }`}>
              {afterState === 'suspended' && <ShieldAlert className="w-5 h-5" />}
              {afterState === 'review' && <Clock className="w-5 h-5" />}
              {afterState === 'resolved' && <ShieldCheck className="w-5 h-5" />}
              
              {afterState === 'suspended' && 'Your account has been suspended'}
              {afterState === 'review' && 'Account Under Review'}
              {afterState === 'resolved' && 'Account Reinstated'}
            </h2>
            
            {afterState === 'review' && (
              <span className="text-sm font-medium text-amber-800 bg-amber-100 px-2 py-1 rounded">
                Case #{MOCK_DATA.suspension.caseNumber}
              </span>
            )}
          </div>

          <div className="p-6">
            <div className="grid grid-cols-3 gap-6">
              
              {/* Left Column: Details */}
              <div className="col-span-2 space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Suspension Status</h3>
                  <div className="bg-gray-50 border border-gray-200 rounded p-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 mt-1">
                        <AlertTriangle className={`w-5 h-5 ${afterState === 'resolved' ? 'text-gray-400' : 'text-amber-500'}`} />
                      </div>
                      <div>
                        <h4 className={`font-semibold text-sm ${afterState === 'resolved' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                          {MOCK_DATA.suspension.trigger}
                        </h4>
                        <p className="text-gray-500 text-sm mt-1">Detected on {MOCK_DATA.suspension.date}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {afterState === 'suspended' && (
                  <div className="animate-in fade-in duration-300">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Action Required</h3>
                    <div className="bg-blue-50 border border-blue-100 rounded p-4 border-l-4 border-l-media-blue">
                      <p className="text-sm text-blue-900 mb-3">
                        <strong>Evidence required:</strong> Submit 30-day Google Analytics export showing traffic source breakdown to verify audience authenticity.
                      </p>
                      <button 
                        onClick={() => setAfterState('review')}
                        className="bg-media-blue hover:bg-media-blue-light text-white px-4 py-2 rounded font-medium text-sm transition-colors flex items-center gap-2"
                      >
                        <UploadCloud className="w-4 h-4" /> Submit appeal documents
                      </button>
                    </div>
                  </div>
                )}

                {afterState === 'review' && (
                  <div className="animate-in fade-in duration-300">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Review Progress</h3>
                    <div className="border border-amber-200 rounded p-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Documents received</p>
                          <p className="text-xs text-gray-500">Currently being reviewed by the Trust & Safety team</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setAfterState('resolved')}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded font-medium text-sm transition-colors text-center border border-gray-200 border-dashed"
                      >
                        (Simulate time passing...)
                      </button>
                    </div>
                  </div>
                )}

                {afterState === 'resolved' && (
                  <div className="animate-in fade-in duration-300">
                    <div className="bg-emerald-50 border border-emerald-200 rounded p-4 flex gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-emerald-900">Appeal Approved</p>
                        <p className="text-sm text-emerald-700 mt-1">
                          Traffic quality verified. Your account has been fully reinstated and ad serving has resumed.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: SLA & Info */}
              <div className="col-span-1 space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded p-4">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Service Level</h3>
                  
                  {afterState === 'suspended' && (
                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <Clock className="w-4 h-4 text-media-blue mt-0.5 flex-shrink-0" />
                      <span>Appeal response guaranteed within <strong>5 business days</strong> of submission.</span>
                    </div>
                  )}

                  {afterState === 'review' && (
                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span>Response expected by:</span>
                        <div className="font-semibold text-gray-900 mt-1">{MOCK_DATA.suspension.expectedResponse}</div>
                      </div>
                    </div>
                  )}

                  {afterState === 'resolved' && (
                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>Resolved on schedule.</span>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- TAB 2: POST-EXIT EARNINGS RECORD ---
const PostExitEarnings = ({ isAfter }) => {
  // before state
  const [beforeState, setBeforeState] = useState('active'); // 'active', 'deactivated'
  
  // after state
  const [afterState, setAfterState] = useState('active'); // 'active', 'statement', 'downloaded', 'deactivated'

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Stat Line */}
      <div className="mb-6 bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-gray-500 mt-0.5" />
        <p className="text-sm text-gray-700">
          <strong className="font-semibold text-gray-900">Comparison:</strong> Before: dashboard access revoked, no proof of balance. After: a permanent, downloadable settlement record — the same way any final payslip works.
        </p>
      </div>

      {!isAfter ? (
        // BEFORE EXPERIENCE
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden min-h-[400px] flex flex-col">
          <div className="p-4 border-b bg-gray-50">
            <h2 className="font-semibold text-gray-800">Account Settings</h2>
          </div>
          
          <div className="p-6 flex-grow flex flex-col justify-center items-center">
            {beforeState === 'active' ? (
              <div className="max-w-md w-full border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Close Account</h3>
                <p className="text-gray-500 text-sm mb-6">Switching to another network? You can deactivate your Media.net account here.</p>
                
                <button 
                  onClick={() => setBeforeState('deactivated')}
                  className="w-full bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-4 py-2 rounded font-medium text-sm transition-colors"
                >
                  Deactivate my Media.net account
                </button>
              </div>
            ) : (
              <div className="max-w-md w-full text-center animate-in fade-in zoom-in-95 duration-300">
                <div className="bg-gray-900 rounded-lg p-8 shadow-lg border border-gray-800 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black opacity-50 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
                    <Lock className="w-12 h-12 text-gray-400 mb-4" />
                    <h2 className="text-xl font-bold text-white mb-2">Login unavailable</h2>
                    <p className="text-gray-400 text-sm mb-4">Account has been closed.</p>
                    <div className="bg-gray-800 border border-gray-700 px-4 py-2 rounded text-sm text-gray-300">
                      Outstanding balance: unknown
                    </div>
                  </div>
                  
                  {/* Blurred mock dashboard behind */}
                  <div className="opacity-20 blur-[2px]">
                    <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
                    <div className="h-20 bg-gray-800 rounded mb-4"></div>
                    <div className="flex gap-4">
                      <div className="h-32 bg-gray-800 rounded w-1/2"></div>
                      <div className="h-32 bg-gray-800 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
                <p className="text-red-500 text-xs font-bold uppercase tracking-wider mt-6">
                  No record retained after account closure
                </p>
                
                <button 
                  onClick={() => setBeforeState('active')}
                  className="mt-8 text-gray-500 hover:text-gray-700 text-sm underline"
                >
                  Reset prototype
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        // AFTER EXPERIENCE
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden min-h-[400px] flex flex-col relative">
          
          {afterState === 'deactivated' && (
            <div className="absolute top-0 left-0 right-0 bg-emerald-50 border-b border-emerald-200 p-3 flex items-center justify-center gap-2 text-emerald-800 text-sm z-20 animate-in slide-in-from-top duration-300">
              <CheckCircle className="w-4 h-4" />
              <span>Your final statement remains accessible at <strong>{MOCK_DATA.earnings.email}</strong> even after account closure.</span>
            </div>
          )}

          <div className={`p-4 border-b ${afterState === 'deactivated' ? 'mt-10 bg-gray-100' : 'bg-gray-50'}`}>
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              {afterState === 'active' && 'Account Settings'}
              {(afterState === 'statement' || afterState === 'downloaded') && (
                <><button onClick={() => setAfterState('active')} className="text-gray-400 hover:text-gray-600"><ChevronLeft className="w-5 h-5"/></button> Final Settlement</>
              )}
              {afterState === 'deactivated' && 'Media.net'}
            </h2>
          </div>

          <div className="p-6 flex-grow flex flex-col justify-center items-center bg-media-bg">
            
            {afterState === 'active' && (
              <div className="max-w-md w-full bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Close Account</h3>
                <p className="text-gray-500 text-sm mb-6">Switching to another network? You can deactivate your Media.net account here.</p>
                
                <button 
                  onClick={() => setAfterState('statement')}
                  className="w-full bg-media-blue hover:bg-media-blue-light text-white px-4 py-2 rounded font-medium text-sm transition-colors flex items-center justify-center gap-2"
                >
                  Proceed to Account Closure <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {(afterState === 'statement' || afterState === 'downloaded') && (
              <div className="max-w-2xl w-full animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                  <div className="bg-media-blue p-6 text-white flex justify-between items-end">
                    <div>
                      <h2 className="text-xl font-bold mb-1">Final Earnings Statement</h2>
                      <p className="text-media-blue-light text-sm opacity-80">Generated {MOCK_DATA.suspension.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm opacity-80 mb-1">Pending Balance</p>
                      <p className="text-2xl font-bold text-media-accent">{MOCK_DATA.earnings.pending}</p>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-start gap-3 mb-6 bg-blue-50 p-3 rounded border border-blue-100">
                      <Info className="w-5 h-5 text-media-blue mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-blue-900">
                        This statement guarantees your final pending balance will be paid out on the scheduled date: <strong>{MOCK_DATA.earnings.pendingDate}</strong>.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Lifetime Summary</h4>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-sm text-gray-600">Total Earnings to Date</span>
                        <span className="font-semibold text-gray-900">{MOCK_DATA.earnings.total}</span>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Recent History</h4>
                      <div className="border rounded overflow-hidden">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
                            <tr>
                              <th className="px-4 py-2 font-medium">Month</th>
                              <th className="px-4 py-2 font-medium">Status</th>
                              <th className="px-4 py-2 font-medium text-right">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {MOCK_DATA.earnings.history.map((row, i) => (
                              <tr key={i} className="border-b last:border-0">
                                <td className="px-4 py-3 text-gray-900">{row.month}</td>
                                <td className="px-4 py-3">
                                  <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-medium">
                                    <CheckCircle className="w-3 h-3" /> {row.status}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right font-medium text-gray-900">{row.amount}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      
                      {afterState === 'statement' ? (
                        <button 
                          onClick={() => setAfterState('downloaded')}
                          className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded font-medium text-sm transition-colors flex items-center gap-2"
                        >
                          <Download className="w-4 h-4" /> Download Statement (PDF)
                        </button>
                      ) : (
                        <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                          <CheckCircle className="w-4 h-4" /> Statement downloaded
                        </div>
                      )}

                      <button 
                        onClick={() => setAfterState('deactivated')}
                        disabled={afterState === 'statement'}
                        className={`px-5 py-2.5 rounded font-medium text-sm transition-colors flex items-center gap-2 ${
                          afterState === 'downloaded' 
                            ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 cursor-pointer' 
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <LogOut className="w-4 h-4" /> Complete Deactivation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {afterState === 'deactivated' && (
              <div className="max-w-md w-full text-center animate-in fade-in zoom-in-95 duration-300">
                <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                  <div className="inline-flex bg-gray-100 p-4 rounded-full mb-4">
                    <LogOut className="w-8 h-8 text-gray-400" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Account Closed</h2>
                  <p className="text-gray-500 text-sm mb-6">Your publisher account has been deactivated successfully.</p>
                  
                  <button 
                    onClick={() => setAfterState('active')}
                    className="text-gray-500 hover:text-gray-700 text-sm underline"
                  >
                    Reset prototype
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

// --- MAIN LAYOUT ---
export default function App() {
  const [activeTab, setActiveTab] = useState('suspension'); // 'suspension', 'earnings'
  const [isAfter, setIsAfter] = useState(false);

  return (
    <div className="min-h-screen bg-media-bg flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-media-blue rounded flex items-center justify-center">
                <BarChart className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">Media.net <span className="font-light text-gray-500 text-sm ml-2">Publisher Hub</span></span>
            </div>
            
            <div className="flex items-center gap-4">
              <Toggle 
                checked={isAfter} 
                onChange={setIsAfter} 
                labelLeft="Current (Before)" 
                labelRight="Trust Layer (After)" 
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <TabButton 
              active={activeTab === 'suspension'} 
              onClick={() => setActiveTab('suspension')}
            >
              Suspension Transparency
            </TabButton>
            <TabButton 
              active={activeTab === 'earnings'} 
              onClick={() => setActiveTab('earnings')}
            >
              Post-Exit Earnings Record
            </TabButton>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Context Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {activeTab === 'suspension' ? 'Account Suspension' : 'Account Deactivation'}
            </h1>
            <p className="text-gray-500">
              {activeTab === 'suspension' 
                ? 'Addressing Gap 1: Vague suspension triggers and black-hole appeal processes.' 
                : 'Addressing Gap 2: Loss of financial proof upon publisher exit.'}
            </p>
          </div>

          {/* Tab Content */}
          {activeTab === 'suspension' ? (
            <SuspensionTransparency isAfter={isAfter} />
          ) : (
            <PostExitEarnings isAfter={isAfter} />
          )}

        </div>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        :root {
          --color-media-blue: #1D4E89;
          --color-media-blue-light: #2A5FA5;
          --color-media-accent: #F5821F;
          --color-media-bg: #F7F8FA;
        }
        .bg-media-blue { background-color: var(--color-media-blue); }
        .text-media-blue { color: var(--color-media-blue); }
        .border-media-blue { border-color: var(--color-media-blue); }
        
        .bg-media-blue-light { background-color: var(--color-media-blue-light); }
        .text-media-blue-light { color: var(--color-media-blue-light); }
        
        .bg-media-accent { background-color: var(--color-media-accent); }
        .text-media-accent { color: var(--color-media-accent); }
        
        .bg-media-bg { background-color: var(--color-media-bg); }
      `}} />
    </div>
  );
}
