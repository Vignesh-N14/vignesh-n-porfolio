import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  LANGUAGES_DATA,
  PERSONAL_INFO,
  PROJECTMATE_DATA,
  SKILL_CATEGORIES,
} from './portfolioData';
import {
  filterSkillCategories,
  getProjectMateModuleGroup,
  getProjectModalData,
  getSkillFilterTabs,
  getTotalSkillCount,
  validateProjectMateModuleCoverage,
} from './portfolioHelpers';

test('filterSkillCategories returns all 7 categories for "all"', () => {
  const result = filterSkillCategories(SKILL_CATEGORIES, 'all');
  assert.equal(result.length, 7);
});

test('getSkillFilterTabs exposes exact 8 requested labels and maps every category tab cleanly', () => {
  const tabs = getSkillFilterTabs();
  assert.deepEqual(
    tabs.map((t) => t.label),
    [
      'All Skills',
      'Web Technologies',
      'Programming Languages',
      'Frontend Development',
      'Backend Development',
      'Database',
      'Development Tools',
      'Productivity Tools',
    ]
  );

  for (const tab of tabs) {
    const filtered = filterSkillCategories(SKILL_CATEGORIES, tab.id);
    assert.ok(filtered.length >= 1, `Tab ${tab.label} should resolve to at least 1 category`);
  }
});

test('filterSkillCategories isolates specific categories cleanly', () => {
  const web = filterSkillCategories(SKILL_CATEGORIES, 'web');
  assert.equal(web.length, 1);
  assert.equal(web[0].title, 'Web Technologies');
  assert.deepEqual(
    web[0].items.map((item) => item.name),
    ['HTML', 'CSS', 'Bootstrap']
  );

  const backend = filterSkillCategories(SKILL_CATEGORIES, 'backend');
  assert.equal(backend.length, 1);
  assert.equal(backend[0].title, 'Backend Development');
  assert.deepEqual(
    backend[0].items.map((item) => item.name),
    ['Node.js', 'Django', 'Django REST Framework']
  );

  const database = filterSkillCategories(SKILL_CATEGORIES, 'database');
  assert.equal(database.length, 1);
  assert.equal(database[0].title, 'Database');
  assert.deepEqual(
    database[0].items.map((item) => item.name),
    ['SQLite']
  );
});

test('getTotalSkillCount matches exact 15 unique skills without duplicates', () => {
  const total = getTotalSkillCount(SKILL_CATEGORIES);
  assert.equal(total, 15);

  const allNames = SKILL_CATEGORIES.flatMap((cat) => cat.items.map((item) => item.name));
  assert.equal(new Set(allNames).size, 15);
});

test('ProjectMate module groups cover all 12 canonical features without inventing extras', () => {
  const coverage = validateProjectMateModuleCoverage();
  assert.equal(coverage.allFeaturesValid, true);
  assert.equal(coverage.coveredCount, 12);
  assert.equal(coverage.expectedCount, 12);
  assert.equal(PROJECTMATE_DATA.techStack.length, 7);
});

test('getProjectMateModuleGroup resolves valid id and falls back to all', () => {
  const matching = getProjectMateModuleGroup('matching');
  assert.equal(matching.label, 'Discovery & Teams');
  assert.ok(matching.features.includes('Skill-based matching'));

  const fallback = getProjectMateModuleGroup('unknown-id');
  assert.equal(fallback.id, 'all');
  assert.equal(fallback.features.length, 12);
});

test('getProjectModalData resolves ProjectMate and Android Based PC Control System accurately', () => {
  const pm = getProjectModalData('projectmate');
  assert.equal(pm.kind, 'featured');
  assert.equal(pm.project.title, 'ProjectMate');
  assert.ok(pm.project.problemSolved.length > 0);
  assert.equal(pm.project.developmentDetails.length, 3);

  const pc = getProjectModalData('android-pc-control');
  assert.equal(pc.kind, 'secondary');
  assert.equal(pc.project.title, 'Android Based PC Control System');
  assert.ok(pc.project.explorationContext.includes('academic project'));
  assert.equal(pc.project.highlights.length, 4);
});

test('Personal info, education, certifications, and languages match required constraints', () => {
  assert.equal(PERSONAL_INFO.email, 'vignesh.n.0309@gmail.com');
  assert.equal(PERSONAL_INFO.phone, '+91 7339459773');
  assert.equal(PERSONAL_INFO.linkedin, 'https://www.linkedin.com/in/vignesh-n14');
  assert.equal(EDUCATION_DATA.length, 2);
  assert.equal(CERTIFICATIONS_DATA.length, 3);
  assert.deepEqual(LANGUAGES_DATA, ['English', 'Tamil']);
});
