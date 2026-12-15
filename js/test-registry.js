// =========================================================================
// APEX CORE - TEST REGISTRY ENGINE
// DO NOT EDIT THE CODE IN THIS SECTION!
// =========================================================================
window.apexTestRegistry = [];

window.registerTest = function (config) {
  const safeId = (config.series + "_" + config.name)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_");

  // Normalize `answer` ("A", "B") to `correct` (0, 1) for exam engine compatibility
  if (config.questions) {
    config.questions.forEach((q) => {
      if (q.answer !== undefined && q.correct === undefined) {
        if (q.type === "NAT") {
          let num;
          if (typeof q.answer === "number") {
            num = q.answer;
          } else if (typeof q.answer === "string") {
            num = parseFloat(q.answer);
          }
          if (num !== undefined && !isNaN(num)) {
            q.correct = [num, num];
          } else if (Array.isArray(q.answer)) {
            q.correct = q.answer;
          }
        } else if (typeof q.answer === "string") {
          q.correct = q.answer.toUpperCase().charCodeAt(0) - 65;
        } else if (Array.isArray(q.answer)) {
          q.correct = q.answer.map((a) =>
            typeof a === "string" ? a.toUpperCase().charCodeAt(0) - 65 : a,
          );
        }
      }
    });
  }

  window.testMap = window.testMap || {};
  if (Array.isArray(config.questions) && config.questions.length > 0) {
    window.testMap[safeId] = config.questions;
  }

  window.testBackendIdMap = window.testBackendIdMap || {};
  window.testBackendIdMap[config.series + "|" + config.name] = safeId;
  window.testBackendIdMap[config.name] = safeId;
  let matchName = config.name.replace(/^[A-Za-z]+\s*-\s*/, "");
  let compositeKey = config.series + "|" + matchName;
  window.testBackendIdMap[compositeKey] = safeId;
  window.testBackendIdMap[matchName] = safeId; // Fallback

  window.apexTestRegistry.push(config);
};

document.addEventListener("DOMContentLoaded", () => {
  if (window.testSeries && window.apexTestRegistry) {
    window.apexTestRegistry.forEach((config) => {
      // Find series by exact ID or by title (case-insensitive)
      const series = window.testSeries.find(
        (s) =>
          s.id === config.series ||
          s.title.toLowerCase() === config.series.toLowerCase(),
      );
      if (series) {
        series.schedule.push([
          config.name,
          config.date,
          config.questionCount || (config.questions ? config.questions.length : 0),
        ]);
      } else {
        console.warn("Could not find test series for:", config.series);
      }
    });
  }
});


registerTest({"series":"ece-gate-pyq","name":"TWT - Digital Circuit-1","date":"July 07, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Digital Circuit-2","date":"july 11, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Analog Circuit-1","date":"july 14, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Analog Circuit-2","date":"july 14, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Analog Circuit-3","date":"july 17, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Networks-1","date":"july 11, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Networks-2","date":"july 18, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Control System-1","date":"july 13, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Control System-2","date":"july 20, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Signals & Systems-1","date":"july 24, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Signals & Systems-2","date":"july 28, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Electronic Devices-1","date":"july 16, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Electronic device-2","date":"july 21, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Communication-1","date":"july 22, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Communication-2","date":"july 27, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Communication-3","date":"aug 01, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Electromagnetic-3","date":"aug 08, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Electromagnetic-2","date":"aug 04, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Electromagnetic-1","date":"july 30, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - COA","date":"aug 07, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Engineering Mathematics-1","date":"july 25, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - Engineering Mathematics-2","date":"aug 08, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - General Aptitude-1","date":"july 23, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"TWT - General Aptitude-2","date":"aug 12, 2026","questionCount":17});
registerTest({"series":"ece-gate-pyq","name":"SWT - Digital Circuit","date":"july 11, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Analog Circuit","date":"july 14, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Networks","date":"july 11, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Control System","date":"july 20, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Signals & Systems","date":"july 28, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Electronic Devices","date":"july 16, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - digital Communication System","date":"aug 03, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Electromagnetic","date":"july 30, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - COA","date":"aug 12, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Engineering Mathematics","date":"july 25, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - General Aptitude","date":"july 23, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"SWT - Analog communication system","date":"aug 01, 2026","questionCount":33});
registerTest({"series":"demo-test","name":"TWT - Digital Logic-1","date":"July 07, 2026","questionCount":15});
registerTest({"series":"demo-test","name":"SWT - Digital logic-2","date":"July 15, 2026","questionCount":25});
registerTest({"series":"demo-test","name":"TWT - Communication-3","date":"aug 01, 2026","questionCount":17});
registerTest({"series":"demo-test","name":"TWT - Computer Organization and Architecture-1","date":"July 13, 2026","questionCount":17});
registerTest({"series":"demo-test","name":"TWT - Power Systems-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"demo-test","name":"TWT - Digital logic-1","date":"May 23, 2026","questionCount":17});
registerTest({"series":"demo-test","name":"TWT - Database-1","date":"June 05, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Theory Of Computation-1","date":"July 08, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Theory Of Computation-2","date":"July 09, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Discrete Mathematics-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - General Aptitude-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - General Aptitude-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Operating System-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Operating System-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Programming and Data Structures-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Programming and Data Structures-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Computer Networks-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Computer Networks-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Digital Logic-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Digital Logic-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Discrete Mathematics-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Discrete Mathematics-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Compiler Design-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Compiler Design-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Engineering Mathematics-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Database-1","date":"July 11, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Database-2","date":"July 12, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Computer Organization and Architecture-1","date":"July 13, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Computer Organization and Architecture-2","date":"July 13, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Algorithms-1","date":"July 13, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"TWT - Algorithm-2","date":"July 13, 2026","questionCount":17});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Computer Networks","date":"July 16, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Programming and Data Structure","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Database","date":"July 16, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - General Aptitude","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Engineering Mathematics","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Operating System","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Theory of Computation","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Digital Logic","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Compiler Design","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Discrete Mathematics","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Algorithms","date":"July 17, 2026","questionCount":33});
registerTest({"series":"cse-gate-2026-pyq","name":"SWT - Computer Organization and Architecture","date":"July 17, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electric Circuits-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Engineering Mathematics-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - General Aptitude-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - General Aptitude-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Signals &Systems-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Signals &Systems-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Power Electronics-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Power Electronics-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electrical &Electronics Measurements-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electrical &Electronics Measurements-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Digital Electronics-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electric Circuits-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Digital Electronics-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Analog Electronics-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Analog Electronics-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electromagnetic Fields-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electromagnetic Fields-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Control Systems-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Control Systems-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electrical Machines-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Electrical Machines-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Power Systems-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Power Systems-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"TWT - Engineering Mathematics-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"ee-gate-pyq","name":"SWT - Electrical Circits","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Digital Electronics","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Analog Electronics","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Electromagnetic Fields","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Control Systems","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Electrical Machines","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Power Systems","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Engineering Mathematics","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - General Aptitude","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Signals &Systems","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Power Electronics","date":"July 16, 2026","questionCount":33});
registerTest({"series":"ee-gate-pyq","name":"SWT - Electrical &Electronics Measurements","date":"July 16, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"TWT - Linear Algebra-1","date":"July 14, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Programming, Data Structures and Algorithms-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Programming, Data Structures and Algorithms-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Database Management and Warehouse-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Database Management and Warehouse-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Machine Learning-1","date":"July 16, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Machine Learning-2","date":"July 16, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Machine Learning-3","date":"July 16, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Artificial Intelligence-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Linear Algebra-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Artificial Intelligence-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Calculus and Optimization-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Calculus and Optimization-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Probability and Statistics-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Probability and Statistics-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - Probability and Statistics-3","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - General Aptitude-1","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"TWT - General Aptitude-2","date":"July 15, 2026","questionCount":17});
registerTest({"series":"da-gate-pyq","name":"SWT - Linear Algebra","date":"July 15, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"SWT - Calculus and Optimization","date":"July 15, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"SWT - Probability and Statistics","date":"July 15, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"SWT - Programming, Data Structures and Algorithms","date":"July 15, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"SWT - Database Management and Warehouse","date":"July 15, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"SWT - Artificial Intelligence","date":"July 15, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"SWT - General Aptitude","date":"July 15, 2026","questionCount":33});
registerTest({"series":"da-gate-pyq","name":"SWT - Machine Learning","date":"July 15, 2026","questionCount":33});
registerTest({"series":"ece-gate-pyq","name":"FST - Basic Level Test-1","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ece-gate-pyq","name":"FST - Basic Level Test-2","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ece-gate-pyq","name":"FST - Basic Level Test-3","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ece-gate-pyq","name":"FST - Basic Level Test-4","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ece-gate-pyq","name":"FST - Advance Level Test-1","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ece-gate-pyq","name":"FST - Advance Level Test-2","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ece-gate-pyq","name":"FST - Advance Level Test-3","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ece-gate-pyq","name":"FST - Advance Level Test-4","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Basic Level Test - 1","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Basic Level Test - 2","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Basic Level Test - 3","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Basic Level Test - 4","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Advance Level Test - 1","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Advance Level Test - 2","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Advance Level Test - 3","date":"November 10, 2026","questionCount":65});
registerTest({"series":"da-gate-pyq","name":"FST - Advance Level Test - 4","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Basic Level Test - 1","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Basic Level Test - 2","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Basic Level Test - 3","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Basic Level Test - 4","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Advance Level Test - 1","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Advance Level Test - 2","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Advance Level Test - 3","date":"November 10, 2026","questionCount":65});
registerTest({"series":"ee-gate-pyq","name":"FST - Advance Level Test - 4","date":"November 10, 2026","questionCount":65});
