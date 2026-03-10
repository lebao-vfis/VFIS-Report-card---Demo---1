const studentInfo = {
  name: "Trần Phạm Minh Châu",
  gradeClass: "Grade 9 - 9A",
  dob: "26/02/2008",
  studentId: "1212400507",
  schoolYear: "2024-2025"
};

const performanceSummary = [
  { tt: 1, subject: "English", t1: "10", t2: "10", end: "10" },
  { tt: 2, subject: "Mathematics", t1: "10", t2: "10", end: "10" },
  { tt: 3, subject: "Biology", t1: "", t2: "10", end: "10" },
  { tt: 4, subject: "Geography", t1: "9", t2: "", end: "9" },
  { tt: 5, subject: "Physics", t1: "9", t2: "9", end: "9" },
  { tt: 6, subject: "Ethics", t1: "9", t2: "10", end: "10" },
  { tt: 7, subject: "Chemistry", t1: "9", t2: "10", end: "10" },
  { tt: 8, subject: "Social studies", t1: "10", t2: "10", end: "10" },
  { tt: 9, subject: "Health education", t1: "9", t2: "9", end: "9" },
  { tt: 10, subject: "Physical education", t1: "7", t2: "7", end: "7" },
  { tt: 11, subject: "Home economics", t1: "8", t2: "8", end: "8" },
  { tt: 12, subject: "ICT", t1: "9", t2: "10", end: "10" },
  { tt: 13, subject: "Artistic and practical elective subjects", t1: "Excellent", t2: "Excellent", end: "Excellent" },
  { tt: 14, subject: "Vietnamese literature", t1: "9\nVery good", t2: "9\nVery good", end: "9\nVery good" },
  { tt: 15, subject: "Vietnamese studies", t1: "4\nNeed improvement", t2: "5\nFair", end: "5\nFair" },
  { tt: "", subject: "STUDENT CONDUCT", t1: "Very good", t2: "Very good", end: "Very good" }
];

const detailedFeedback = [
  {
    subject: "English",
    t1: "10", t2: "10", end: "10",
    extra: "CEFR Level: B1-B2",
    comment: "Your assignments are consistently above the standard for this grade. You are mature, focused, and determined. Keep up the excellent work."
  },
  {
    subject: "Mathematic",
    t1: "10", t2: "10", end: "10",
    comment: "You have demonstrated strong understanding and a hardworking attitude throughout the school year. Your ability to solve problems accurately and complete assignments on time shows solid skills and dedication. You are a focused and reliable student, which is a great strength. To continue improving, consider challenging yourself with extension problems or exploring real-life applications of the math you’ve learned. To grow even further, try to be more active in class discussions by sharing your ideas and asking questions. Your voice and thinking add value to the learning environment."
  },
  {
    subject: "Biology",
    t1: "", t2: "10", end: "10",
    comment: "You continue to be a very skillful student who consistently demonstrates clear understanding and thoughtful engagement. Your homework and classwork are well-organized, and your participation in discussions reflects your strong grasp of the content. Well done, Chau—keep up the excellent work and stay curious!"
  },
  {
    subject: "Geography",
    t1: "9", t2: "", end: "9",
    comment: "You are a talented student who regularly participates in class discussions. Your homework remains consistently well done, and your positive attitude toward the subject has strengthened even further this term. Keep up the amazing work, Chau!"
  },
  {
    subject: "Physics",
    t1: "9", t2: "9", end: "9",
    comment: "You excelled in both your projects and tests this year, consistently demonstrating deep understanding and critical thinking. Your projects were highly creative, detailed, and showed an exceptional ability to apply physics concepts to real-world situations. On tests, you consistently achieved top marks, clearly explaining your reasoning and solving complex problems with ease. Your work showed a high degree of independence, precision, and reflection. You have gone above and beyond expectations and set a strong example for your peers."
  },
  {
    subject: "Ethics",
    t1: "9", t2: "10", end: "10",
    comment: "During Term 2, we examined how different people perceive different situations and express their personal values. We explored the historical development of feminist movements, considering a variety of viewpoints. In addition, we looked into the foundation and evolution of human rights, analyzing contemporary challenges and ongoing violations around the world.\n\nYou have been consistently active and engaged throughout the term. In the assessed essay, you demonstrated excellent critical thinking and a deep understanding of the key ideas. Your contributions in class were thoughtful and relevant, and your work has always been thorough and well-prepared."
  },
  {
    subject: "Social studies",
    t1: "10", t2: "10", end: "10",
    comment: "It was great getting to know you, although briefly, this year. You are a bright and hard-working student who is a pleasure to have in the classroom. Your strong English skills allow you to quickly comprehend and understand Historical and Social Studies concepts and timelines. You were able to weave your English skills and rhetorical devices learned in class into your speeches, and did a fantastic job. You accurately understood the historical situations, and argued successfully for a course of action. Especially commendable is your use of direct quotes and evidence from the primary sources. This is what real historians do, so be proud! Keep up your hard work and positive mindset, and you will continue to achieve."
  },
  {
    subject: "Chemistry",
    t1: "9", t2: "10", end: "10",
    comment: "You consistently demonstrate a deep understanding of chemical concepts and apply them with confidence. You actively participate in discussions and often go beyond the textbook knowledge. You are a role model for your classmates in both attitude and performance."
  },
  {
    subject: "Health education",
    t1: "9", t2: "9", end: "9",
    comment: "You have gained a strong understanding of the topics we studied, and you contribute well in class activities. Your independent work is detailed and shows that you take responsibility for your learning. Continue building on this strong foundation."
  },
  {
    subject: "Physical education",
    t1: "7", t2: "7", end: "7",
    comment: "This semester, you have, among other things, played Finnish baseball and golf. You can demonstrate great activity and cooperation skills if you want to. I would like to see that more. Good job!"
  },
  {
    subject: "Home economics",
    t1: "8", t2: "8", end: "8",
    comment: "You are able to work independently and do the tasks as instructed by the teacher. Your skills to take responsibility for your part in teamwork are developing. You know how to find information with the help of a teacher."
  },
  {
    subject: "Guidance counselling",
    t1: "", t2: "", end: "",
    comment: "You show a consistent effort in your studies and it's clear that you are working toward improvement in your studies. Your approach to setting personal goals is developing; continue to refine these as you progress. You have demonstrated a solid understanding of your strengths and interests and you have been open to exploring a variety of possibilities for your future studies and career."
  },
  {
    subject: "ICT",
    t1: "9", t2: "10", end: "10",
    comment: "I see that you already have a solid foundation. You’ve made a good effort, and I really appreciate that. You can definitely go further if you keep trying. This is a great starting point for your next improvement. Advice: Review the parts you’re unsure about and don’t hesitate to ask questions."
  },
  {
    subject: "Artistic and practical elective subjects",
    t1: "Excellent", t2: "Excellent", end: "Excellent",
    comment: "You completed the song composition, music video, and LP cover design projects as required for this elective. The music video production displayed a clear understanding of visual storytelling, and improvements in technical aspects like shot composition would refine your filmmaking skills. Their LP cover design was imaginative, and a deeper exploration of design principles could create a more cohesive and impactful presentation."
  },
  {
    subject: "Vietnamese literature",
    t1: "9\nVery good", t2: "9\nVery good", end: "9\nVery good",
    comment: "You show a strong aptitude for Literature, as reflected in both your learning progress and test results. Your writing and reading comprehension skills have improved significantly. Additionally, your active participation in class is truly commendable. Keep up the excellent work!"
  },
  {
    subject: "Vietnamese studies",
    t1: "4\nNeed improvement", t2: "5\nFair", end: "5\nFair",
    comment: "You always study actively, take initiative in learning, and enthusiastically participate in class activities. Your serious attitude and eagerness to learn are your outstanding strengths."
  }
];

function createFooter() {
  return `
    <div class="mt-auto pt-6 border-t border-slate-200">
      <div class="text-[9px] text-slate-400 leading-relaxed">
        <p><strong class="font-semibold text-slate-500">Grading (verbal scale):</strong> Needs Improvement, Fair, Good, Very Good.</p>
        <p><strong class="font-semibold text-slate-500">Grading (numerical scale):</strong> Fail (1–4), Adequate (5), Moderate (6), Satisfactory (7), Good (8), Very Good (9), Excellent (10).</p>
        <p><strong class="font-semibold text-slate-500">Conduct (verbal scale):</strong> Not Acceptable, Not Achieving, Needs Improvement, Fair, Good, Very Good, Excellent.</p>
      </div>
    </div>
  `;
}

function createRadarChart() {
  const size = 250;
  const center = size / 2;
  const radius = 80;
  const sides = 7;
  const dataScales = [0.8, 0.9, 0.7, 0.85, 0.95, 0.6, 0.75];

  const labels = [
    "Thinking &\nLearning to\nlearn",
    "Cultural\n\nCompetence,\nInteraction\n&\nSelf-Expression",
    "Self-Care &\nManaging\nDaily Life",
    "Multiliteracy",
    "ICT\nCompetence",
    "Working Life\nSkills &\nEntrepreneurship",
    "Participation\nIn\nSustainable\nDevelopment"
  ];

  const colors = [
    { main: '#ef4444', light: '#fee2e2' }, // Red
    { main: '#f97316', light: '#ffedd5' }, // Orange
    { main: '#eab308', light: '#fef9c3' }, // Yellow
    { main: '#22c55e', light: '#dcfce7' }, // Green
    { main: '#3b82f6', light: '#dbeafe' }, // Blue
    { main: '#a855f7', light: '#f3e8ff' }, // Purple
    { main: '#ec4899', light: '#fce7f3' }, // Pink
  ];

  const getWedgePath = (startAngle, endAngle, r) => {
    const x1 = center + r * Math.cos(startAngle);
    const y1 = center + r * Math.sin(startAngle);
    const x2 = center + r * Math.cos(endAngle);
    const y2 = center + r * Math.sin(endAngle);
    const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;
    return `M ${center} ${center} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  let segmentsHtml = '';
  for (let i = 0; i < sides; i++) {
    const startAngle = i * (2 * Math.PI / sides) - Math.PI / 2;
    const endAngle = (i + 1) * (2 * Math.PI / sides) - Math.PI / 2;
    const scale = dataScales[i];
    
    segmentsHtml += `
      <g>
        <path d="${getWedgePath(startAngle, endAngle, radius)}" fill="${colors[i].light}"></path>
        <path d="${getWedgePath(startAngle, endAngle, radius * scale)}" fill="${colors[i].main}"></path>
      </g>
    `;
  }

  let circlesHtml = '';
  [0.2, 0.4, 0.6, 0.8, 1].forEach(scale => {
    circlesHtml += `<circle cx="${center}" cy="${center}" r="${radius * scale}" fill="none" stroke="#cbd5e1" stroke-width="0.5"></circle>`;
  });

  let axesHtml = '';
  for (let i = 0; i < sides; i++) {
    const angle = i * (2 * Math.PI / sides) - Math.PI / 2;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    axesHtml += `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}" stroke="#94a3b8" stroke-width="1"></line>`;
  }

  let labelsHtml = '';
  labels.forEach((label, i) => {
    const angle = (i + 0.5) * (2 * Math.PI / sides) - Math.PI / 2;
    const labelRadius = radius + 25;
    const x = center + labelRadius * Math.cos(angle);
    const y = center + labelRadius * Math.sin(angle);
    
    let textAnchor = "middle";
    if (Math.cos(angle) > 0.1) textAnchor = "start";
    else if (Math.cos(angle) < -0.1) textAnchor = "end";

    const lines = label.split('\n');
    let tspans = '';
    lines.forEach((line, j) => {
      const dy = j === 0 ? (lines.length === 1 ? 0 : - (lines.length - 1) * 3) : 7;
      tspans += `<tspan x="${x}" dy="${dy}">${line}</tspan>`;
    });

    labelsHtml += `
      <text x="${x}" y="${y}" text-anchor="${textAnchor}" dominant-baseline="middle" style="font-size: 6px; font-family: sans-serif; fill: #1e293b; font-weight: bold;">
        ${tspans}
      </text>
    `;
  });

  return `
    <div class="relative w-[350px] h-[350px]">
      <svg viewBox="0 0 250 250" class="w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
        ${segmentsHtml}
        ${circlesHtml}
        ${axesHtml}
        <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="#64748b" stroke-width="1.5"></circle>
        ${labelsHtml}
      </svg>
    </div>
  `;
}

function createFeedbackCard(fb) {
  return `
    <div class="mb-6 break-inside-avoid">
      <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        <div class="flex items-stretch border-b border-slate-100 bg-white">
          <div class="flex-grow p-4 flex flex-col justify-center">
            <h3 class="text-sm font-bold text-slate-800 uppercase tracking-wide">${fb.subject}</h3>
            ${fb.extra ? `<div class="text-[10px] font-bold text-blue-500 uppercase tracking-widest mt-1">${fb.extra}</div>` : ''}
          </div>
          <div class="flex shrink-0">
            <div class="w-16 bg-amber-50/30 border-l border-slate-100 flex flex-col items-center justify-center p-2">
              <div class="text-[8px] font-bold text-amber-500/70 uppercase tracking-widest mb-1">Term 1</div>
              <div class="text-sm font-bold text-amber-600 text-center whitespace-pre-line leading-tight">${fb.t1 || '-'}</div>
            </div>
            <div class="w-16 bg-blue-50/30 border-l border-slate-100 flex flex-col items-center justify-center p-2">
              <div class="text-[8px] font-bold text-blue-500/70 uppercase tracking-widest mb-1">Term 2</div>
              <div class="text-sm font-bold text-blue-600 text-center whitespace-pre-line leading-tight">${fb.t2 || '-'}</div>
            </div>
            <div class="w-20 bg-emerald-50/30 border-l border-slate-100 flex flex-col items-center justify-center p-2">
              <div class="text-[8px] font-bold text-emerald-500/70 uppercase tracking-widest mb-1">End Year</div>
              <div class="text-sm font-bold text-emerald-600 text-center whitespace-pre-line leading-tight">${fb.end || '-'}</div>
            </div>
          </div>
        </div>
        <div class="p-5 bg-slate-50/50 flex-grow">
          <p class="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line">${fb.comment}</p>
        </div>
      </div>
    </div>
  `;
}

function renderPage1() {
  let tableRows = '';
  performanceSummary.forEach(row => {
    tableRows += `
      <tr>
        <td class="border border-slate-200 p-2 text-center">${row.tt}</td>
        <td class="border border-slate-200 p-2">${row.subject}</td>
        <td class="border border-slate-200 p-2 text-center whitespace-pre-line ${row.t1 === '' ? 'bg-slate-100' : ''}">${row.t1}</td>
        <td class="border border-slate-200 p-2 text-center whitespace-pre-line ${row.t2 === '' ? 'bg-slate-100' : ''}">${row.t2}</td>
        <td class="border border-slate-200 p-2 text-center whitespace-pre-line">${row.end}</td>
      </tr>
    `;
  });

  return `
    <div class="page-container">
      <div class="flex-grow flex flex-col">
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-4">
            <div class="text-6xl font-black text-[#0055A5] tracking-tighter">VFIS</div>
            <div class="text-[10px] font-bold text-[#0055A5] leading-tight border-l-2 border-[#0055A5] pl-2">
              Vietnam<br/>Finland<br/>International<br/>School
            </div>
          </div>
          <div class="text-center mb-8">
            <h1 class="text-lg font-bold text-black uppercase">REPORT CARD - END OF SCHOOL YEAR</h1>
            <h2 class="text-lg font-bold text-black uppercase">INTERNATIONAL PROGRAMME</h2>
          </div>
        </div>

        <div class="flex justify-between items-start mb-8">
          <div class="grid grid-cols-[120px_1fr] gap-y-1 text-[13px] text-black">
            <div>Student Name</div><div>${studentInfo.name}</div>
            <div>Grade - Class</div><div>${studentInfo.gradeClass}</div>
            <div>Date of Birth</div><div>${studentInfo.dob}</div>
            <div>Student ID</div><div>${studentInfo.studentId}</div>
            <div>School Year</div><div>${studentInfo.schoolYear}</div>
          </div>
          <div class="w-[110px] h-[140px] bg-slate-200 border border-slate-300 rounded-md flex items-center justify-center overflow-hidden">
             <div class="w-full h-full bg-slate-300 flex items-center justify-center text-slate-500 text-xs text-center p-2">
               Student<br/>Photo
             </div>
          </div>
        </div>

        <div class="mb-6">
          <h3 class="text-[13px] font-bold text-black uppercase mb-2">TRANSVERSAL COMPETENCIES PROFILE</h3>
          <div class="flex items-end justify-center gap-8">
            <div class="radar-chart-container w-[350px] h-[350px] flex-shrink-0">
              ${createRadarChart()}
            </div>
            <div class="w-14 h-14 bg-white border border-gray-200 shadow-sm flex items-center justify-center p-1 rounded-md mb-8 flex-shrink-0">
              <div class="w-full h-full bg-[#1e3a8a] relative flex items-center justify-center">
                <div class="absolute w-full h-1.5 bg-white"></div>
                <div class="absolute h-full w-1.5 bg-white"></div>
                <div class="absolute top-1 left-1 w-2 h-2 bg-white"></div>
                <div class="absolute bottom-1 right-1 w-2 h-2 bg-white"></div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-[13px] font-bold text-black uppercase mb-2">ACADEMIC PERFORMANCE SUMMARY</h3>
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
            <table class="w-full text-left border-collapse text-[13px] text-slate-800">
              <thead>
                <tr class="bg-slate-50">
                  <th class="border border-slate-200 p-2 font-bold text-center w-10">TT</th>
                  <th class="border border-slate-200 p-2 font-bold">Subject name</th>
                  <th class="border border-slate-200 p-2 font-bold text-center w-24">Term 1</th>
                  <th class="border border-slate-200 p-2 font-bold text-center w-24">Term 2</th>
                  <th class="border border-slate-200 p-2 font-bold text-center w-24">End-of-<br/>Year</th>
                </tr>
              </thead>
              <tbody>
                ${tableRows}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderPage2() {
  const subjects = detailedFeedback.slice(0, 5);
  let cardsHtml = '';
  subjects.forEach(fb => cardsHtml += createFeedbackCard(fb));

  return `
    <div class="page-container">
      <div class="flex-grow flex flex-col">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-6 h-1 bg-blue-600 rounded-full"></div>
          <h2 class="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Homeroom Teacher's Comment</h2>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8 bg-blue-50/30">
          <p class="text-xs text-slate-700 leading-relaxed">
            Your strong work ethic, open-minded approach to learning, and genuine enthusiasm are truly appreciated. You consistently approach your academic tasks with commendable responsibility and maturity. Your inherent kindness and positive outlook foster a genuinely supportive environment for all peers.
          </p>
        </div>

        <div class="flex items-center gap-3 mb-6">
          <div class="w-6 h-1 bg-blue-600 rounded-full"></div>
          <h2 class="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Detailed Subject Academic Feedback</h2>
        </div>

        <div class="flex flex-col flex-grow">
          ${cardsHtml}
        </div>
        ${createFooter()}
      </div>
    </div>
  `;
}

function renderPage3() {
  const subjects = detailedFeedback.slice(5, 10);
  let cardsHtml = '';
  subjects.forEach(fb => cardsHtml += createFeedbackCard(fb));

  return `
    <div class="page-container">
      <div class="flex-grow flex flex-col">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-6 h-1 bg-blue-600 rounded-full"></div>
          <h2 class="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Detailed Subject Academic Feedback (Cont.)</h2>
        </div>
        <div class="flex flex-col flex-grow">
          ${cardsHtml}
        </div>
        ${createFooter()}
      </div>
    </div>
  `;
}

function renderPage4() {
  const subjects = detailedFeedback.slice(10, 16);
  let cardsHtml = '';
  subjects.forEach(fb => cardsHtml += createFeedbackCard(fb));

  return `
    <div class="page-container">
      <div class="flex-grow flex flex-col">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-6 h-1 bg-blue-600 rounded-full"></div>
          <h2 class="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Detailed Subject Academic Feedback (Cont.)</h2>
        </div>
        <div class="flex flex-col flex-grow">
          ${cardsHtml}
        </div>
        ${createFooter()}
      </div>
    </div>
  `;
}

function renderPage5() {
  return `
    <div class="page-container">
      <div class="flex-grow flex flex-col">
        <div class="flex-grow flex flex-col justify-center px-12">
          <div class="grid grid-cols-2 gap-24">
            <div class="flex flex-col">
              <div class="h-32 border-b border-slate-200 mb-4 relative">
                <div class="absolute bottom-2 left-0 w-full text-center opacity-20">
                  <span class="font-['Brush_Script_MT',cursive] text-4xl">Ulla-Maija</span>
                </div>
              </div>
              <div class="text-sm font-bold text-slate-800">Myllyluoma Ulla-Maija</div>
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Homeroom teacher</div>
              <div class="text-xs font-medium text-slate-500 mt-4">26/05/2025</div>
            </div>

            <div class="flex flex-col">
              <div class="h-32 border-b border-slate-200 mb-4 relative">
                <div class="absolute bottom-2 left-0 w-full text-center opacity-20">
                  <span class="font-['Brush_Script_MT',cursive] text-4xl">Suvi Kristiina</span>
                </div>
              </div>
              <div class="text-sm font-bold text-slate-800">Miekk-Oja Suvi Kristiina</div>
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Head of School</div>
            </div>
          </div>
        </div>
        ${createFooter()}
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('app-container');
  container.innerHTML = `
    ${renderPage1()}
    ${renderPage2()}
    ${renderPage3()}
    ${renderPage4()}
    ${renderPage5()}
  `;
});
