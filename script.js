// --- Voice Assistant: Read text on hover ---
let voiceAssistantEnabled = false;

function getIndianVoice(langHint) {
  const voices = window.speechSynthesis.getVoices();
  if (langHint === 'hi') {
    return voices.find(v => v.lang.startsWith('hi') || v.name.toLowerCase().includes('hindi')) || voices.find(v => v.lang.startsWith('en-IN'));
  }
  return voices.find(v => v.lang === 'en-IN') || voices.find(v => v.lang.startsWith('en'));
}

function speakText(text, langHint = 'en') {
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = getIndianVoice(langHint);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = langHint;
  }
  utter.rate = 1;
  window.speechSynthesis.speak(utter);
}

function addVoiceHoverListeners() {
  const selectors = 'h1,h2,h3,h4,h5,h6,p,button,label,span,a,td,th';
  document.querySelectorAll(selectors).forEach(el => {
    el.addEventListener('mouseenter', voiceHoverHandler);
    el.addEventListener('mouseleave', voiceLeaveHandler);
  });
}

function removeVoiceHoverListeners() {
  const selectors = 'h1,h2,h3,h4,h5,h6,p,button,label,span,a,td,th';
  document.querySelectorAll(selectors).forEach(el => {
    el.removeEventListener('mouseenter', voiceHoverHandler);
    el.removeEventListener('mouseleave', voiceLeaveHandler);
  });
}

function voiceHoverHandler(e) {
  if (!voiceAssistantEnabled) return;
  const el = e.currentTarget;
  const text = el.innerText || el.textContent;
  const isHindi = /[\u0900-\u097F]/.test(text) || (el.lang && el.lang.startsWith('hi'));
  speakText(text, isHindi ? 'hi' : 'en-IN');
}

function voiceLeaveHandler(e) {
  window.speechSynthesis.cancel();
}

function setVoiceAssistant(enabled) {
  voiceAssistantEnabled = enabled;
  if (enabled) {
    addVoiceHoverListeners();
    document.getElementById('voiceToggle').classList.add('bg-blue-600', 'text-white');
  } else {
    removeVoiceHoverListeners();
    document.getElementById('voiceToggle').classList.remove('bg-blue-600', 'text-white');
    window.speechSynthesis.cancel();
  }
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = function() {
    // Do nothing, listeners are added/removed by toggle
  };
  document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('voiceToggle').addEventListener('click', function() {
      setVoiceAssistant(!voiceAssistantEnabled);
    });
  });
}

// Qualification selection logic
document.getElementById('class10Btn').onclick = function() {
  document.getElementById('stream-selection').classList.remove('hidden');
  document.getElementById('stream-comparison').classList.remove('hidden');
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    document.getElementById('stream-selection').scrollIntoView({ behavior: 'smooth' });
  }, 400);
};

document.getElementById('class12Btn').onclick = function() {
  document.getElementById('stream-selection').classList.add('hidden');
  document.getElementById('stream-comparison').classList.add('hidden');
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
};

// Stream selection logic for Class 10th
document.querySelectorAll('.stream-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const stream = btn.getAttribute('data-stream');
    const marks = parseFloat(document.getElementById('marksInput').value);
    let msg = '';
    if (isNaN(marks) || marks < 0 || marks > 100) {
      msg = 'Please enter your valid Class 10th marks (0-100%) to get a suggestion.';
    } else if (stream === 'Science') {
      msg = marks >= 75
        ? 'With your marks, Science is a strong option! It opens careers in engineering, medicine, and research.'
        : 'Science is challenging; consider your marks and interest before choosing.';
    } else if (stream === 'Commerce') {
      msg = marks >= 60
        ? 'Commerce is a good fit. You can pursue business, finance, and management careers.'
        : 'Commerce is accessible and offers diverse career options.';
    } else if (stream === 'Arts') {
      msg = 'Arts/Humanities is open to all marks. Choose if you are passionate about literature, history, or social sciences.';
    } else if (stream === 'Vocational') {
      msg = 'Vocational streams offer practical skills for direct jobs or specialized studies.';
    }
    document.getElementById('streamResult').textContent = msg;
  });
});

// ---------- Data ----------
const QUIZ = [
  {id:'num', text:'I enjoy solving math or logic puzzles.', cat:'Numerical'},
  {id:'num', text:'I can quickly calculate percentages/ratios in my head.', cat:'Numerical'},
  {id:'ver', text:'I explain ideas clearly in writing or speech.', cat:'Verbal'},
  {id:'ver', text:'I like reading articles/books to learn new topics.', cat:'Verbal'},
  {id:'spat', text:'I visualize shapes, maps, or designs easily.', cat:'Spatial'},
  {id:'spat', text:'I enjoy working with diagrams and charts.', cat:'Spatial'},
  {id:'cre', text:'I come up with original ideas or designs.', cat:'Creative'},
  {id:'cre', text:'I enjoy art, music, or designing interfaces.', cat:'Creative'},
  {id:'soc', text:'I like helping others solve their problems.', cat:'Social'},
  {id:'soc', text:'I enjoy teamwork and mentoring juniors.', cat:'Social'},
  {id:'prac', text:'I prefer building/repairing or hands‑on tasks.', cat:'Practical'},
  {id:'prac', text:'I like planning and organizing events/ops.', cat:'Practical'},
  // 13th quiz - Creative field, textile
  {id:'cre', text:'I enjoy working with textile and fibres.', cat:'Creative'}
];

const RIASEC = {
  R: 'Practical / Realistic',
  I: 'Investigative',
  A: 'Artistic',
  S: 'Social',
  E: 'Enterprising',
  C: 'Conventional'
};

const RIASEC_TAGS = [
  {code:'R', label:'Fix/Build things'},
  {code:'R', label:'Operate tools/labs'},
  {code:'I', label:'Do experiments'},
  {code:'I', label:'Analyze data'},
  {code:'A', label:'Design visuals/UI'},
  {code:'A', label:'Create content'},
  {code:'S', label:'Teach/Tutor'},
  {code:'S', label:'Counsel people'},
  {code:'E', label:'Start a venture'},
  {code:'E', label:'Lead a team'},
  {code:'C', label:'Budget/Accounts'},
  {code:'C', label:'Organize data'}
];

const CAREERS = [
  // Importance: 3=High, 2=Medium, 1=Low. This is how critical the aptitude is for the career.
  // Required: The ideal score (1-5) for this aptitude.
  {name:'Software Engineer', aptitudes:{num:{req:5, imp:3}, ver:{req:3, imp:2}, spat:{req:3, imp:1}, cre:{req:3, imp:2}, soc:{req:1, imp:1}, prac:{req:4, imp:2}}, riasec:['I','C'], skills:['DSA','Web Dev','Version Control'], roadmap:[
    'Learn Python/JS basics (2–3 weeks)',
    'Data structures & algorithms (4 weeks)',
    'Build 2 mini‑projects (portfolio)',
    'Internship/OSS contribution'
  ]},
  {name:'Data Analyst', aptitudes:{num:{req:5, imp:3}, ver:{req:4, imp:2}, spat:{req:2, imp:1}, cre:{req:3, imp:2}, soc:{req:2, imp:1}, prac:{req:2, imp:1}}, riasec:['I','C'], skills:['SQL','Excel','Power BI'], roadmap:[
    'Excel + basic statistics',
    'SQL querying & joins',
    'Power BI dashboards',
    'Capstone: real dataset analysis'
  ]},
  {name:'UX Designer', aptitudes:{cre:{req:5, imp:3}, soc:{req:4, imp:2}, ver:{req:4, imp:2}, spat:{req:4, imp:2}, num:{req:2, imp:1}, prac:{req:1, imp:1}}, riasec:['A','S'], skills:['Figma','User Research','Prototyping'], roadmap:[
    'Learn Figma + design fundamentals',
    'User interviews & usability tests',
    'Design a mobile app (case study)',
    'Portfolio & mock interviews'
  ]},
  {name:'Mechanical Engineer', aptitudes:{prac:{req:5, imp:3}, spat:{req:4, imp:3}, num:{req:4, imp:2}, ver:{req:2, imp:1}, cre:{req:2, imp:1}, soc:{req:1, imp:1}}, riasec:['R','I'], skills:['CAD','Manufacturing','Thermo'], roadmap:[
    'Basics of engineering drawing',
    'CAD tools (Fusion/AutoCAD)',
    'Mini project: 3D part design',
    'Internship at workshop/plant'
  ]},
  {name:'Clinical Psychologist', aptitudes:{soc:{req:5, imp:3}, ver:{req:5, imp:3}, prac:{req:3, imp:1}, cre:{req:2, imp:1}, num:{req:2, imp:1}, spat:{req:1, imp:1}}, riasec:['S','I'], skills:['Counseling','Research','Ethics'], roadmap:[
    'Intro to psychology',
    'Counseling basics + empathy',
    'Volunteer helpline/NGO',
    'Entrance prep for masters'
  ]},
  {name:'Chartered Accountant', aptitudes:{num:{req:5, imp:3}, prac:{req:4, imp:2}, ver:{req:4, imp:2}, soc:{req:2, imp:1}, cre:{req:1, imp:1}, spat:{req:1, imp:1}}, riasec:['C','E'], skills:['Accounting','Tax','Audit'], roadmap:[
    'Tally/Book‑keeping basics',
    'GST & taxation concepts',
    'Intern under a CA',
    'CA Foundation prep'
  ]},
  {name:'Civil Services (IAS/IPS/IFS)', aptitudes:{ver:{req:5, imp:3}, soc:{req:4, imp:2}, prac:{req:4, imp:2}, num:{req:4, imp:2}, cre:{req:2, imp:1}, spat:{req:1, imp:1}}, riasec:['E','S'], skills:['General Studies','Current Affairs','Leadership'], roadmap:[
    'NCERT & basic books (GS)',
    'Mock tests & answer writing',
    'Interview preparation',
    'Optional subject mastery'
  ]},
  {name:'Doctor (MBBS)', aptitudes:{soc:{req:5, imp:3}, ver:{req:4, imp:2}, num:{req:4, imp:2}, prac:{req:3, imp:1}, spat:{req:2, imp:1}, cre:{req:2, imp:1}}, riasec:['I','S'], skills:['Biology','Patient Care','Clinical Skills'], roadmap:[
    'NEET preparation',
    'MBBS coursework',
    'Internship in hospital',
    'PG entrance/MD prep'
  ]},
  {name:'Teacher/Educator', aptitudes:{ver:{req:5, imp:3}, soc:{req:4, imp:3}, cre:{req:3, imp:1}, num:{req:3, imp:1}, prac:{req:2, imp:1}, spat:{req:1, imp:1}}, riasec:['S','A'], skills:['Pedagogy','Subject Knowledge','Communication'], roadmap:[
    'B.Ed or relevant degree',
    'Classroom teaching practice',
    'Educational technology tools',
    'Prepare for CTET/TET'
  ]},
  {name:'Product Manager', aptitudes:{num:{req:4, imp:2}, ver:{req:4, imp:2}, cre:{req:4, imp:2}, soc:{req:3, imp:2}, prac:{req:3, imp:1}, spat:{req:2, imp:1}}, riasec:['E','C'], skills:['Product Strategy','Market Research','Teamwork'], roadmap:[
    'Learn basics of product lifecycle',
    'Build a mock product plan',
    'Intern with startups',
    'Case study interviews'
  ]},
  {name:'Lawyer', aptitudes:{ver:{req:5, imp:3}, soc:{req:4, imp:2}, num:{req:3, imp:2}, cre:{req:2, imp:1}, prac:{req:2, imp:1}, spat:{req:1, imp:1}}, riasec:['E','C'], skills:['Legal Reasoning','Research','Advocacy'], roadmap:[
    'Prepare for CLAT/LSAT',
    'LLB coursework',
    'Intern at law firms',
    'Moot court & debates'
  ]},
  {name:'Architect', aptitudes:{spat:{req:5, imp:3}, cre:{req:5, imp:3}, num:{req:3, imp:2}, prac:{req:3, imp:1}, ver:{req:2, imp:1}, soc:{req:2, imp:1}}, riasec:['A','R'], skills:['Design','AutoCAD','Model Making'], roadmap:[
    'NATA/JEE Arch prep',
    'B.Arch coursework',
    'Portfolio development',
    'Internship at architecture firm'
  ]},
  {
    name: 'Textile Engineer',
    aptitudes: {cre:{req:5, imp:3}, prac:{req:4, imp:2}, num:{req:3, imp:2}, ver:{req:2, imp:1}, spat:{req:2, imp:1}, soc:{req:2, imp:1}},
    riasec: ['A','R'],
    skills: ['Textile Technology', 'Fabric Science', 'Production Management'],
    roadmap: [
      'Learn basics of textile fibers and materials',
      'Understand textile manufacturing processes',
      'Mini project: Design a fabric or textile product',
      'Internship at a textile company or research lab'
    ]
  }
];

const COLLEGES = [
  {
    name: 'IIT Bombay',
    state: 'Maharashtra',
    city: 'Mumbai',
    fees: 220000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 98,
    details: 'B.Tech CSE, Data Science, Mechanical',
    website: 'https://www.iitb.ac.in/'
  },
  {
    name: "St. Xavier's College",
    state: 'Maharashtra',
    city: 'Mumbai',
    fees: 35000,
    careers: ['Chartered Accountant', 'Teacher/Educator', 'Lawyer'],
    cutoff: 92,
    details: 'B.Com, BMS, BA Psychology',
    website: 'https://xaviers.ac/'
  },
  {
    name: 'AIIMS Delhi',
    state: 'Delhi',
    city: 'Delhi',
    fees: 1628,
    careers: ['Doctor (MBBS)'],
    cutoff: 99,
    details: 'MBBS, Nursing, Paramedical',
    website: 'https://www.aiims.edu/'
  },
  {
    name: 'NID Ahmedabad',
    state: 'Gujarat',
    city: 'Ahmedabad',
    fees: 200000,
    careers: ['UX Designer', 'Architect'],
    cutoff: 85,
    details: 'B.Des, M.Des',
    website: 'https://www.nid.edu/'
  },
  {
    name: 'Delhi University',
    state: 'Delhi',
    city: 'Delhi',
    fees: 15000,
    careers: ['Teacher/Educator', 'Lawyer', 'Product Manager'],
    cutoff: 95,
    details: 'BA, BSc, B.Com, MA, MSc',
    website: 'https://www.du.ac.in/'
  },
  {
    name: 'NITRA Technical Campus',
    state: 'Uttar Pradesh',
    city: 'Ghaziabad',
    fees: 120000,
    careers: ['Textile Engineer'],
    cutoff: 75,
    details: 'B.Tech in Textile Technology, AICTE approved, industry-oriented curriculum, strong placement in textile sector, hostel & modern labs.',
    website: 'https://www.nitra.ac.in/nitra-technical-campus'
  },
  // --- More colleges from all over India ---
  {
    name: 'IIT Delhi',
    state: 'Delhi',
    city: 'New Delhi',
    fees: 220000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 98,
    details: 'B.Tech, M.Tech, PhD',
    website: 'https://home.iitd.ac.in/'
  },
  {
    name: 'IIT Madras',
    state: 'Tamil Nadu',
    city: 'Chennai',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 98,
    details: 'B.Tech, M.Tech, PhD',
    website: 'https://www.iitm.ac.in/'
  },
  {
    name: 'IIT Kanpur',
    state: 'Uttar Pradesh',
    city: 'Kanpur',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 98,
    details: 'B.Tech, M.Tech, PhD',
    website: 'https://www.iitk.ac.in/'
  },
  {
    name: 'IIT Kharagpur',
    state: 'West Bengal',
    city: 'Kharagpur',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 98,
    details: 'B.Tech, M.Tech, PhD',
    website: 'https://www.iitkgp.ac.in/'
  },
  {
    name: 'IIT Roorkee',
    state: 'Uttarakhand',
    city: 'Roorkee',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 97,
    details: 'B.Tech, M.Tech, PhD',
    website: 'https://www.iitr.ac.in/'
  },
  {
    name: 'IIT Guwahati',
    state: 'Assam',
    city: 'Guwahati',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 97,
    details: 'B.Tech, M.Tech, PhD',
    website: 'https://www.iitg.ac.in/'
  },
  {
    name: 'NIT Trichy',
    state: 'Tamil Nadu',
    city: 'Tiruchirappalli',
    fees: 150000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 95,
    details: 'B.Tech, M.Tech, MCA',
    website: 'https://www.nitt.edu/'
  },
  {
    name: 'NIT Surathkal',
    state: 'Karnataka',
    city: 'Mangalore',
    fees: 150000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 94,
    details: 'B.Tech, M.Tech, MCA',
    website: 'https://www.nitk.ac.in/'
  },
  {
    name: 'NIT Warangal',
    state: 'Telangana',
    city: 'Warangal',
    fees: 150000,
    careers: ['Software Engineer', 'Mechanical Engineer', 'Product Manager'],
    cutoff: 94,
    details: 'B.Tech, M.Tech, MCA',
    website: 'https://www.nitw.ac.in/'
  },
  {
    name: 'BITS Pilani',
    state: 'Rajasthan',
    city: 'Pilani',
    fees: 250000,
    careers: ['Software Engineer', 'Product Manager'],
    cutoff: 97,
    details: 'B.E., M.Sc., MBA',
    website: 'https://www.bits-pilani.ac.in/'
  },
  {
    name: 'VIT Vellore',
    state: 'Tamil Nadu',
    city: 'Vellore',
    fees: 195000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 90,
    details: 'B.Tech, M.Tech',
    website: 'https://vit.ac.in/'
  },
  {
    name: 'SRM University',
    state: 'Tamil Nadu',
    city: 'Chennai',
    fees: 250000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 85,
    details: 'B.Tech, M.Tech',
    website: 'https://www.srmist.edu.in/'
  },
  {
    name: 'Manipal University',
    state: 'Karnataka',
    city: 'Manipal',
    fees: 300000,
    careers: ['Software Engineer', 'Doctor (MBBS)'],
    cutoff: 85,
    details: 'B.Tech, MBBS, MBA',
    website: 'https://manipal.edu/'
  },
  {
    name: 'Jadavpur University',
    state: 'West Bengal',
    city: 'Kolkata',
    fees: 12000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 90,
    details: 'B.E., B.Tech, M.Tech',
    website: 'http://www.jaduniv.edu.in/'
  },
  {
    name: 'Presidency College',
    state: 'West Bengal',
    city: 'Kolkata',
    fees: 5000,
    careers: ['Teacher/Educator', 'Lawyer'],
    cutoff: 85,
    details: 'BA, BSc, MA, MSc',
    website: 'https://www.presiuniv.ac.in/'
  },
  {
    name: 'Banaras Hindu University',
    state: 'Uttar Pradesh',
    city: 'Varanasi',
    fees: 12000,
    careers: ['Doctor (MBBS)', 'Teacher/Educator'],
    cutoff: 90,
    details: 'MBBS, BSc, BA, MA',
    website: 'https://www.bhu.ac.in/'
  },
  {
    name: 'Jamia Millia Islamia',
    state: 'Delhi',
    city: 'New Delhi',
    fees: 12000,
    careers: ['Software Engineer', 'Lawyer'],
    cutoff: 90,
    details: 'B.Tech, BA, LLB',
    website: 'https://www.jmi.ac.in/'
  },
  {
    name: 'Aligarh Muslim University',
    state: 'Uttar Pradesh',
    city: 'Aligarh',
    fees: 12000,
    careers: ['Doctor (MBBS)', 'Lawyer'],
    cutoff: 88,
    details: 'MBBS, BA, LLB',
    website: 'https://www.amu.ac.in/'
  },
  {
    name: 'University of Hyderabad',
    state: 'Telangana',
    city: 'Hyderabad',
    fees: 15000,
    careers: ['Teacher/Educator', 'Data Analyst'],
    cutoff: 85,
    details: 'MA, MSc, PhD',
    website: 'https://uohyd.ac.in/'
  },
  {
    name: 'Christ University',
    state: 'Karnataka',
    city: 'Bengaluru',
    fees: 180000,
    careers: ['Teacher/Educator', 'Product Manager'],
    cutoff: 80,
    details: 'BA, BBA, MBA',
    website: 'https://christuniversity.in/'
  },
  {
    name: 'Symbiosis International University',
    state: 'Maharashtra',
    city: 'Pune',
    fees: 250000,
    careers: ['Product Manager', 'Lawyer'],
    cutoff: 85,
    details: 'BBA, MBA, LLB',
    website: 'https://www.siu.edu.in/'
  },
  {
    name: 'Indian Statistical Institute',
    state: 'West Bengal',
    city: 'Kolkata',
    fees: 20000,
    careers: ['Data Analyst'],
    cutoff: 95,
    details: 'B.Stat, M.Stat',
    website: 'https://www.isical.ac.in/'
  },
  {
    name: 'Tata Institute of Social Sciences',
    state: 'Maharashtra',
    city: 'Mumbai',
    fees: 40000,
    careers: ['Clinical Psychologist', 'Teacher/Educator'],
    cutoff: 85,
    details: 'BA, MA, MSW',
    website: 'https://www.tiss.edu/'
  },
  {
    name: 'Indian Institute of Science',
    state: 'Karnataka',
    city: 'Bengaluru',
    fees: 30000,
    careers: ['Data Analyst', 'Mechanical Engineer'],
    cutoff: 97,
    details: 'BSc, MSc, PhD',
    website: 'https://www.iisc.ac.in/'
  },
  {
    name: 'Indian Institute of Foreign Trade',
    state: 'Delhi',
    city: 'New Delhi',
    fees: 200000,
    careers: ['Product Manager'],
    cutoff: 90,
    details: 'MBA, MA Economics',
    website: 'https://www.iift.ac.in/'
  },
  {
    name: 'Indian Institute of Management Ahmedabad',
    state: 'Gujarat',
    city: 'Ahmedabad',
    fees: 2300000,
    careers: ['Product Manager'],
    cutoff: 99,
    details: 'MBA, PGPX',
    website: 'https://www.iima.ac.in/'
  },
  {
    name: 'Indian Institute of Management Bangalore',
    state: 'Karnataka',
    city: 'Bengaluru',
    fees: 2300000,
    careers: ['Product Manager'],
    cutoff: 99,
    details: 'MBA, PGP',
    website: 'https://www.iimb.ac.in/'
  },
  {
    name: 'Indian Institute of Management Calcutta',
    state: 'West Bengal',
    city: 'Kolkata',
    fees: 2300000,
    careers: ['Product Manager'],
    cutoff: 99,
    details: 'MBA, PGP',
    website: 'https://www.iimcal.ac.in/'
  },
  {
    name: 'Indian Institute of Management Lucknow',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
    fees: 2100000,
    careers: ['Product Manager'],
    cutoff: 98,
    details: 'MBA, PGP',
    website: 'https://www.iiml.ac.in/'
  },
  {
    name: 'Indian Institute of Management Kozhikode',
    state: 'Kerala',
    city: 'Kozhikode',
    fees: 2000000,
    careers: ['Product Manager'],
    cutoff: 98,
    details: 'MBA, PGP',
    website: 'https://www.iimk.ac.in/'
  },
  {
    name: 'Indian Institute of Management Indore',
    state: 'Madhya Pradesh',
    city: 'Indore',
    fees: 2000000,
    careers: ['Product Manager'],
    cutoff: 98,
    details: 'MBA, PGP',
    website: 'https://www.iimidr.ac.in/'
  },
  {
    name: 'Indian Institute of Technology BHU',
    state: 'Uttar Pradesh',
    city: 'Varanasi',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 97,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitbhu.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Hyderabad',
    state: 'Telangana',
    city: 'Hyderabad',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 97,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iith.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Gandhinagar',
    state: 'Gujarat',
    city: 'Gandhinagar',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 96,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitgn.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Indore',
    state: 'Madhya Pradesh',
    city: 'Indore',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 96,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iiti.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Mandi',
    state: 'Himachal Pradesh',
    city: 'Mandi',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 95,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitmandi.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Ropar',
    state: 'Punjab',
    city: 'Rupnagar',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 95,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitrpr.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Patna',
    state: 'Bihar',
    city: 'Patna',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 95,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitp.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Bhubaneswar',
    state: 'Odisha',
    city: 'Bhubaneswar',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 95,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitbbs.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Jodhpur',
    state: 'Rajasthan',
    city: 'Jodhpur',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 95,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitj.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Palakkad',
    state: 'Kerala',
    city: 'Palakkad',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 94,
    details: 'B.Tech, M.Tech',
    website: 'https://iitpkd.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Tirupati',
    state: 'Andhra Pradesh',
    city: 'Tirupati',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 94,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iittp.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Goa',
    state: 'Goa',
    city: 'Farmagudi',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 94,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitgoa.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Bhilai',
    state: 'Chhattisgarh',
    city: 'Bhilai',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 94,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitbhilai.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Dharwad',
    state: 'Karnataka',
    city: 'Dharwad',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 94,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitdh.ac.in/'
  },
  {
    name: 'Indian Institute of Technology Jammu',
    state: 'Jammu and Kashmir',
    city: 'Jammu',
    fees: 210000,
    careers: ['Software Engineer', 'Mechanical Engineer'],
    cutoff: 94,
    details: 'B.Tech, M.Tech',
    website: 'https://www.iitjammu.ac.in/'
  }
];

const RESOURCES = {
  guidance: [
   // 'What Color Is Your Parachute? (Book)',
    'MyPlan.com - Career exploration',
    'O*NET Interest Profiler',
    'Coursera Career Certificates',
    'LinkedIn Learning paths'
  ],
  events: [
    'National Career Fair - Delhi (Oct 15-16)',
    'College Connect Virtual Fair (Monthly)',
    'Industry Professional Meetups',
    'Parent-Student Guidance Workshops',
    'University Open Houses'
  ],
  network: [
    'ElevateU Parent Community (WhatsApp)',
    'Local School Parent Groups',
    'Career Guidance Support Forums',
    'Monthly Virtual Parent Meetups',
    'Expert AMA Sessions'
  ]
};

// ---------- Helpers ----------
const $ = (q)=>document.querySelector(q);
function saveLocal(key, val){ localStorage.setItem(key, JSON.stringify(val)); }
function readLocal(key, fallback){ try {return JSON.parse(localStorage.getItem(key)) ?? fallback;} catch{ return fallback; } }

// ---------- Animate sections on scroll ----------
function animateOnScroll() {
  const sections = document.querySelectorAll('section, .guide-section, #resultCards > div, #collegeList > div');
  sections.forEach(sec => {
    sec.classList.add('section-animate');
  });

  function reveal() {
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        sec.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', reveal, {passive:true});
  window.addEventListener('resize', reveal);
  setTimeout(reveal, 200);
}
document.addEventListener('DOMContentLoaded', animateOnScroll);

// ---------- Render Quiz ----------
// Add progress bar and make quiz more interactive and beautiful
const quizContainer = document.getElementById('quizContainer');

// Add a progress bar above the quiz
const quizProgress = document.createElement('div');
quizProgress.className = 'quiz-progress-bar mb-6';
quizProgress.innerHTML = `<div class="quiz-progress-bar-inner" style="width:0%"></div>`;
quizContainer.parentElement.insertBefore(quizProgress, quizContainer);

const CHOICE_COLORS = [
  'bg-gray-200 text-gray-700 border-gray-300',
  'bg-red-100 text-red-700 border-red-300',
  'bg-yellow-100 text-yellow-800 border-yellow-300',
  'bg-blue-100 text-blue-700 border-blue-300',
  'bg-green-100 text-green-700 border-green-400'
];

QUIZ.forEach((q, i)=>{
  const card = document.createElement('div');
  card.className = 'quiz-card bg-white p-4 rounded-2xl border shadow-sm flex items-center justify-between gap-4 transition-all';
  card.innerHTML = `
    <div class="text-sm"><span class="font-semibold">Q${i+1}.</span> ${q.text} <span class="text-xs text-gray-500">(${q.cat})</span></div>
    <div class="flex gap-1">${[1,2,3,4,5].map(n=>
      `<button data-id="${q.id}" data-idx="${i}" data-score="${n}" class="rate px-3 py-1 rounded-lg border text-xs font-semibold transition-all ${CHOICE_COLORS[n-1]}">${n}</button>`
    ).join('')}</div>
  `;
  quizContainer.appendChild(card);
});

const scores = {num:0, ver:0, spat:0, cre:0, soc:0, prac:0};
const counts = {num:0, ver:0, spat:0, cre:0, soc:0, prac:0};
const quizAnswers = Array(QUIZ.length).fill(null);

function updateQuizProgress() {
  const answered = quizAnswers.filter(x=>x!==null).length;
  const percent = Math.round((answered/QUIZ.length)*100);
  quizProgress.querySelector('.quiz-progress-bar-inner').style.width = percent + '%';
}

document.querySelectorAll('.rate').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const id = e.target.dataset.id;
    const s = Number(e.target.dataset.score);
    const idx = Number(e.target.dataset.idx);

    // Save answer for progress
    quizAnswers[idx] = s;
    updateQuizProgress();

    counts[id]++;
    scores[id] = (scores[id]*(counts[id]-1)+s)/counts[id];

    // Animate card and highlight
    const card = e.target.closest('.quiz-card');
    card.classList.add('active');
    setTimeout(()=>card.classList.remove('active'), 180);

    // Remove highlight from all, add to selected
    e.target.parentElement.querySelectorAll('button').forEach((b, i)=>{
      b.classList.remove('selected', 'ring-2', 'ring-blue-400', 'scale-110', 'shadow-lg');
      b.className = b.className.replace(/bg-\w+-100|text-\w+-700|text-\w+-800|border-\w+-300|border-\w+-400/g, '');
      b.classList.add(...CHOICE_COLORS[i].split(' '));
    });
    e.target.classList.add('selected', 'ring-2', 'ring-blue-400', 'scale-110', 'shadow-lg');
    refreshResults();
  });
});

// ---------- RIASEC tags ----------
const riasecEl = document.getElementById('riasecTags');
const riasecSel = [];
RIASEC_TAGS.forEach(t=>{
  const b = document.createElement('button');
  b.className = 'px-3 py-1 rounded-2xl border text-sm hover:border-blue-600';
  b.textContent = `${t.label}`;
  b.addEventListener('click', ()=>{
    const i = riasecSel.indexOf(t.code);
    if(i>-1){ riasecSel.splice(i,1); b.classList.remove('bg-blue-50','border-blue-600','text-blue-700'); }
    else { riasecSel.push(t.code); b.classList.add('bg-blue-50','border-blue-600','text-blue-700'); }
    refreshResults();
  });
  riasecEl.appendChild(b);
});

// ---------- Recommendation Engine ----------
function scoreCareer(c){
  let weightedMismatch = 0;
  let totalImportance = 0;

  Object.entries(c.aptitudes).forEach(([apt, {req, imp}]) => {
    const userScore = scores[apt] || 0;
    // Calculate the squared difference to penalize larger gaps more heavily
    const difference = Math.pow(userScore - req, 2);
    // Apply the importance weight to the mismatch
    weightedMismatch += difference * imp;
    totalImportance += 16 * imp; // Max possible mismatch for one aptitude is (5-1)^2 = 16
  });

  // Normalize the weighted mismatch
  const aptitudeFit = 1 - (weightedMismatch / totalImportance);

  // RIASEC alignment bonus (now contributes up to 20% of the final score)
  const overlap = c.riasec.filter(x => riasecSel.includes(x)).length;
  const interestBonus = (overlap / c.riasec.length) * 0.2; 

  // Combine scores: 80% for aptitude fit, 20% for interest bonus
  const finalScore = (aptitudeFit * 0.8) + interestBonus;
  
  return Math.max(0, finalScore);
}

function refreshResults(){
  const list = [...CAREERS].map(c=>({c, s:scoreCareer(c)})).sort((a,b)=>b.s-a.s);
  renderResults(list.slice(0,4));
  // update hero
  const top = list.slice(0,3).map(x=>x.c.name);
  document.getElementById('heroMatches').innerHTML = top.map((t,i)=>`<li>${t}</li>`).join('');
  const str = Object.entries(scores).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k])=>({num:'Numerical',ver:'Verbal',spat:'Spatial',cre:'Creativity',soc:'Social',prac:'Practical'}[k]));
  document.getElementById('heroStrengths').innerHTML = str.map(s=>`<li>${s}</li>`).join('');
}

function renderResults(top){
  const wrap = document.getElementById('resultCards');
  wrap.innerHTML = '';
  top.forEach(({c,s})=>{
    const imgUrl = CAREER_IMAGES[c.name] || "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80";
    const el = document.createElement('div');
    el.className = 'bg-white p-0 rounded-2xl border shadow-sm overflow-hidden flex flex-col';
    el.innerHTML = `
      <div style="width:100%;height:180px;overflow:hidden;">
        <img src="${imgUrl}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;">
      </div>
      <div class='p-5 flex-1 flex flex-col justify-between' style="position:relative; z-index:1;">
        <div>
          <h4 class='font-semibold text-lg'>${c.name}</h4>
          <div class='text-xs text-gray-500 mt-1'>Fit score: ${(s*100).toFixed(0)}%</div>
          <div class='mt-2 flex gap-2 text-xs flex-wrap'>${c.riasec.map(r=>`<span class='chip'>${r} – ${RIASEC[r]}</span>`).join('')}</div>
        </div>
        <button class='bookmark px-3 py-1 rounded-lg border text-xs mt-3' data-name='${c.name}'>Save</button>
        <div class='mt-3'>
          <p class='text-sm font-medium'>Suggested Skills</p>
          <p class='text-sm text-gray-700'>${c.skills.join(', ')}</p>
        </div>
        <div class='mt-3'>
          <p class='text-sm font-medium'>Your strengths for this career</p>
          ${Object.entries(c.aptitudes)
            // Sort by what matters most and how well you match
            .sort(([, a], [, b]) => {
              const diffA = Math.abs(scores[Object.keys(c.aptitudes).find(k => c.aptitudes[k] === a)] - a.req);
              const diffB = Math.abs(scores[Object.keys(c.aptitudes).find(k => c.aptitudes[k] === b)] - b.req);
              // Primary sort: by importance (desc), Secondary sort: by smallest difference (asc)
              if (b.imp !== a.imp) return b.imp - a.imp;
              return diffA - diffB;
            })
            .map(([k,w])=>{
            const sc = Math.round(((scores[k]||0)/5)*100);
            const label = {num:'Numerical',ver:'Verbal',spat:'Spatial',cre:'Creativity',soc:'Social',prac:'Practical'}[k];
            return `<div class='mt-2'>
              <div class='flex justify-between text-xs'><span>${label}</span><span>${sc}%</span></div>
              <div class='h-2 bg-gray-200 rounded-full overflow-hidden'><div style='width:${sc}%' class='h-2 bg-blue-600'></div></div>
            </div>`
          }).join('')}
        </div>
      </div>
    `;
    wrap.appendChild(el);
  });
  // save buttons
  wrap.querySelectorAll('.bookmark').forEach(b=>b.addEventListener('click',()=>{
    const n = b.dataset.name; const saved = readLocal('savedCareers',[]);
    if(!saved.includes(n)) saved.push(n);
    saveLocal('savedCareers', saved);
    b.textContent = 'Saved ✓';
  }));
}

// ---------- Plan generator ----------
document.getElementById('genPlan').addEventListener('click',()=>{
  const top = [...CAREERS].map(c=>({c, s:scoreCareer(c)})).sort((a,b)=>b.s-a.s)[0]?.c;
  if(!top) return;
  const plan = [
    `Goal: Prepare for ${top.name}`,
    '',
    'Month 1: Foundation',
    `• ${top.roadmap[0]}`,
    '• Create study schedule (5 hrs/week)',
    '',
    'Month 2–3: Core skills',
    `• ${top.roadmap[1]}`,
    '• Weekly practice & reflection',
    '',
    'Month 4: Project',
    `• ${top.roadmap[2]}`,
    '',
    'Month 5: Exposure',
    `• ${top.roadmap[3]}`,
    '',
    'Month 6: Applications',
    '• Shortlist colleges & scholarships',
    '• Mock interviews / portfolio review'
  ].join('\n');
  const pre = document.getElementById('planOut');
  pre.textContent = plan; pre.classList.remove('hidden');
  saveLocal('plan', plan);
});

document.getElementById('printPlan').addEventListener('click',()=>window.print());

// ---------- College Finder ----------
// Show only 4 colleges by default, with "Show More" button to reveal all

let collegesShown = 4;
let collegesExpanded = false;

function renderColleges(list){
  const wrap = document.getElementById('collegeList');
  wrap.innerHTML = '';

  // Only show first N colleges unless expanded
  const visibleList = collegesExpanded ? list : list.slice(0, collegesShown);

  visibleList.forEach(col=>{
    const el = document.createElement('div');
    el.className = 'bg-white p-4 rounded-xl border shadow-sm';
    el.innerHTML = `
      <div class='flex items-start justify-between gap-3'>
        <div>
          <h4 class='font-semibold mb-1'>
            ${col.website 
              ? `<a href="${col.website}" target="_blank" class="text-blue-700 hover:underline">${col.name}</a>`
              : col.name}
          </h4>
          <div class="text-xs text-gray-500 mb-2">${col.city ? col.city + ', ' : ''}${col.state}</div>
          <div class="text-xs text-gray-700 mb-2">${col.details || ''}</div>
          <div class="text-xs text-gray-700 mb-2">Annual Fee: ₹${col.fees.toLocaleString()}</div>
        </div>
        <button class='apply px-3 py-1 rounded-lg border text-xs' data-name='${col.name}'>Add to shortlist</button>
      </div>
    `;
    wrap.appendChild(el);
  });

  // Add "Show More"/"Show Less" button if there are more colleges
  let showBtn = document.getElementById('showMoreColleges');
  if (!showBtn) {
    showBtn = document.createElement('button');
    showBtn.id = 'showMoreColleges';
    showBtn.className = 'mt-4 px-4 py-2 rounded-xl border text-sm bg-gray-100 hover:bg-blue-50 block mx-auto';
    wrap.parentElement.appendChild(showBtn);
  }
  if (list.length > collegesShown) {
    showBtn.textContent = collegesExpanded ? 'Show Less Colleges' : `Show ${list.length - collegesShown} More Colleges`;
    showBtn.style.display = '';
    showBtn.onclick = () => {
      collegesExpanded = !collegesExpanded;
      renderColleges(list);
    };
  } else {
    showBtn.style.display = 'none';
  }

  // Add shortlist logic
  wrap.querySelectorAll('.apply').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const collegesShortlisted = readLocal('collegesShortlisted', []);
      if (!collegesShortlisted.includes(name)) collegesShortlisted.push(name);
      saveLocal('collegesShortlisted', collegesShortlisted);
      btn.textContent = 'Shortlisted ✓';
      updateProgress();
    });
  });
}

// Example usage (call this after DOM is loaded and #collegeList exists)
renderColleges(COLLEGES);

document.getElementById('applyFilters').addEventListener('click',()=>{
  collegesExpanded = false; // Reset to collapsed view on filter
  const st = $('#filterState').value.trim().toLowerCase();
  const max = Number($('#filterMaxFee').value || Infinity);
  const car = $('#filterCareer').value.trim().toLowerCase();
  const list = COLLEGES.filter(c =>
    (st? c.state.toLowerCase().includes(st):true) &&
    c.fees <= max &&
    (car? c.careers.some(x=>x.toLowerCase().includes(car)) : true)
  );
  renderColleges(list);
});

// ---------- Save/Load ----------
document.getElementById('savePlanBtn').addEventListener('click',()=>{
  const data = {scores, riasecSel, savedCareers: readLocal('savedCareers',[]), plan: readLocal('plan','')};
  saveLocal('careerCompass', data);
  alert('Saved to this browser.');
});

document.getElementById('loadDemo').addEventListener('click',()=>{
  // quick prefill to demo
  const demo = {num:4.2, ver:3.6, spat:3.2, cre:4.6, soc:3.4, prac:3.0};
  Object.assign(scores, demo);
  refreshResults();
  window.location.hash = '#results';
});

// ---------- Parents Section Functionality ----------

// Accordion functionality
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.target);
    const isOpen = target.classList.contains('open');

    // Close all accordions
    document.querySelectorAll('.accordion-content').forEach(content => {
      content.classList.remove('open');
    });
    document.querySelectorAll('.accordion-btn span:last-child').forEach(icon => {
      icon.textContent = '+';
    });

    // Open clicked accordion if it was closed
    if (!isOpen) {
      target.classList.add('open');
      btn.querySelector('span:last-child').textContent = '−';
    }
  });
});

// Budget calculator
document.getElementById('calculateCost').addEventListener('click', () => {
  const tuition = Number(document.getElementById('tuition').value) || 0;
  const living = Number(document.getElementById('living').value) || 0;
  const duration = Number(document.getElementById('duration').value) || 0;

  const totalCost = (tuition + living) * duration;

  document.getElementById('totalCost').textContent = `₹${totalCost.toLocaleString()}`;
  document.getElementById('costResult').classList.remove('hidden');
});

// Resource modal
const resourceModal = document.getElementById('resourceModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const networkForm = document.getElementById('networkForm');

const resources = {
  guidance: {
    title: "Career Guidance Resources",
    html: `
      <ul class="list-disc ml-5 space-y-2">
        <li>
          <a href="https://www.ncs.gov.in/" target="_blank" class="text-blue-600 underline font-semibold">National Career Service (NCS)</a>
          <div class="text-xs text-gray-600">Government portal for career information, job search, and counseling in India.</div>
        </li>
        <li>
          <a href="https://www.careers360.com/" target="_blank" class="text-blue-600 underline font-semibold">Careers360</a>
          <div class="text-xs text-gray-600">Explore Indian colleges, entrance exams, career options, and student reviews.</div>
        </li>
        <li>
          <a href="https://www.mindler.com/" target="_blank" class="text-blue-600 underline font-semibold">Mindler Career Assessment</a>
          <div class="text-xs text-gray-600">Personalized career guidance and psychometric tests for Indian students.</div>
        </li>
        <li>
          <a href="https://www.shiksha.com/careers" target="_blank" class="text-blue-600 underline font-semibold">Shiksha Career Library</a>
          <div class="text-xs text-gray-600">Detailed guides on hundreds of careers, eligibility, and salary info.</div>
        </li>
        <li>
          <a href="https://www.indiabix.com/" target="_blank" class="text-blue-600 underline font-semibold">IndiaBIX</a>
          <div class="text-xs text-gray-600">Practice aptitude, reasoning, and interview questions for placements.</div>
        </li>
        <li>
          <a href="https://internshala.com/" target="_blank" class="text-blue-600 underline font-semibold">Internshala</a>
          <div class="text-xs text-gray-600">Find internships, trainings, and career blogs for students in India.</div>
        </li>
        <li>
          <a href="https://www.linkedin.com/learning/" target="_blank" class="text-blue-600 underline font-semibold">LinkedIn Learning</a>
          <div class="text-xs text-gray-600">Online courses for skill-building and career development.</div>
        </li>
        <li>
          <a href="https://www.coursera.org/" target="_blank" class="text-blue-600 underline font-semibold">Coursera Career Certificates</a>
          <div class="text-xs text-gray-600">Industry-recognized certificates in tech, business, and more.</div>
        </li>
        <li>
          <span class="font-semibold">Book:</span> <span class="italic">What Color Is Your Parachute?</span>
          <div class="text-xs text-gray-600">Classic guide to career planning and job search strategies.</div>
        </li>
        <li>
          <span class="font-semibold">Book:</span> <span class="italic">Designing Your Life</span>
          <div class="text-xs text-gray-600">Stanford-based approach to designing a meaningful career and life.</div>
        </li>
      </ul>
      <div class="mt-4 text-xs text-gray-500">
        Tip: Talk to professionals on <a href="https://www.careerguide.com/" target="_blank" class="text-blue-600 underline">CareerGuide.com</a> or join free webinars for real-world insights.
      </div>
    `
  },
  events: {
    title: "Local Events & Workshops",
    html: `
      <ul class="list-disc ml-5">
        <li>Career Fair: <strong>Delhi, 15 Oct 2025</strong></li>
        <li>Online Webinar: "Careers in Data Science" – 22 Sep 2025</li>
        <li>Parent-Student Workshop: <strong>Mumbai, 5 Nov 2025</strong></li>
        <li>Check your school/college notice board for more!</li>
      </ul>
    `
  },
  network: {
    title: "Parent Support Network",
    html: `
      <p>Join our WhatsApp group and monthly Zoom meetups to connect with other parents.</p>
      <p>Share experiences, ask questions, and support each other!</p>
      <p class="font-semibold">Fill the form below to join:</p>
    `
  }
};

function toggleFaq(item) {
  const answer = item.querySelector('.faq-answer');
  answer.classList.toggle('hidden');
}




window.showResources = function(type) {
  modalTitle.textContent = resources[type].title;
  modalContent.innerHTML = resources[type].html;
  networkForm.classList.toggle('hidden', type !== 'network');
  resourceModal.classList.remove('hidden');
};

closeModal.onclick = () => {
  resourceModal.classList.add('hidden');
  networkForm.reset();
};


networkForm.onsubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById('parentName').value.trim();
  const email = document.getElementById('parentEmail').value.trim();
  fetch('/api/join-community', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        modalContent.innerHTML = `<p class="text-green-700 font-semibold">Thank you for joining! We'll email you details soon.</p>`;
        networkForm.classList.add('hidden');
      } else {
        modalContent.innerHTML = `<p class="text-red-700 font-semibold">Failed to save. Please try again.</p>`;
      }
    })
    .catch(() => {
      modalContent.innerHTML = `<p class="text-red-700 font-semibold">Failed to save. Please try again.</p>`;
    });
};

// Optionally, close modal on outside click
resourceModal.addEventListener('click', (e) => {
  if (e.target === resourceModal) {
    resourceModal.classList.add('hidden');
    networkForm.reset();
  }
});

// Progress tracker
function updateProgress() {
  const completedTasks = document.querySelectorAll('.action-item:checked').length;
  const totalTasks = document.querySelectorAll('.action-item').length;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  document.getElementById('completedTasks').textContent = completedTasks;
  document.getElementById('progressPercent').textContent = `${progressPercent}%`;

  // Update careersExplored and collegesShortlisted
  const savedCareers = readLocal('savedCareers', []);
  document.getElementById('careersExplored').textContent = savedCareers.length;
  const collegesShortlisted = readLocal('collegesShortlisted', []).length || 0;
  document.getElementById('collegesShortlisted').textContent = collegesShortlisted;
}

// Action item tracking
document.querySelectorAll('.action-item').forEach(checkbox => {
  checkbox.addEventListener('change', updateProgress);
});

// Make showResources globally available
window.showResources = showResources;


// Use local images for career cards. Place your images in the images/ directory and update the filenames as needed.
const CAREER_IMAGES = {
  "Software Engineer": "images/software.jpg",
  "Data Analyst": "images/analyst.jpeg",
  "UX Designer": "images/ux.jpg",
  "Mechanical Engineer": "images/mechanical.jpg",
  "Clinical Psychologist": "images/psy.jpg",
  "Chartered Accountant": "images/ca.jpg",
  "Civil Services (IAS/IPS/IFS)": "images/cs.jpg",
  "Doctor (MBBS)": "images/doctor.jpg",
  "Teacher/Educator": "images/teacher.jpg",
  "Product Manager": "images/pm.jpg",
  "Lawyer": "images/lawyer.jpg",
  "Architect": "images/arc.jpg",
  "Textile Engineer": "images/textile.jpg"
};

// ...existing code...

// ---------- initial compute ----------
refreshResults();
updateProgress();



// ...existing code...

document.getElementById('feedbackForm').onsubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById('feedbackName').value.trim();
  const email = document.getElementById('feedbackEmail').value.trim();
  const feedback = document.getElementById('feedbackMsg').value.trim();
  const statusEl = document.getElementById('feedbackStatus');

  if (!feedback || feedback.length < 10) {
    statusEl.textContent = "Feedback is required and must be at least 10 characters.";
    statusEl.className = 'mt-3 text-sm text-red-600';
    return;
  }

  // Send data to the server
  fetch('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, feedback })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      statusEl.textContent = "Thank you for your feedback! We've received it.";
      statusEl.className = 'mt-3 text-sm text-green-600';
      document.getElementById('feedbackForm').reset();
    } else {
      statusEl.textContent = data.error || 'An error occurred. Please try again.';
      statusEl.className = 'mt-3 text-sm text-red-600';
    }
  })
  .catch(err => {
    statusEl.textContent = 'Failed to connect to the server. Please ensure it is running.';
    statusEl.className = 'mt-3 text-sm text-red-600';
  });
};

