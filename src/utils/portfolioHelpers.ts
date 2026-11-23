import {
  PROJECTMATE_DATA,
  PROJECTMATE_MODULE_GROUPS,
  SECONDARY_PROJECT_DATA,
  SKILL_CATEGORIES,
  SKILL_FILTER_TABS,
  type FeaturedProject,
  type ProjectMateModuleGroup,
  type SecondaryProject,
  type SkillCategory,
  type SkillFilterTab,
} from './portfolioData';

export type SkillFilterId = 'all' | string;
export type ProjectModalId = 'projectmate' | 'android-pc-control';

/**
 * Filters skill categories by the selected filter tab.
 * Returns all categories when filterId is 'all' or empty.
 */
export function filterSkillCategories(
  categories: SkillCategory[],
  filterId: SkillFilterId
): SkillCategory[] {
  if (!filterId || filterId === 'all') {
    return categories;
  }
  return categories.filter((category) => category.id === filterId);
}

/**
 * Returns the canonical ordered skill filter tabs.
 */
export function getSkillFilterTabs(): SkillFilterTab[] {
  return SKILL_FILTER_TABS;
}

/**
 * Returns the active ProjectMate module group, defaulting to the first ('all') group.
 */
export function getProjectMateModuleGroup(
  groupId: string,
  groups: ProjectMateModuleGroup[] = PROJECTMATE_MODULE_GROUPS
): ProjectMateModuleGroup {
  return groups.find((group) => group.id === groupId) ?? groups[0];
}

/**
 * Resolves full project details for the expanded project modal.
 */
export function getProjectModalData(
  projectId: ProjectModalId
):
  | { kind: 'featured'; project: FeaturedProject }
  | { kind: 'secondary'; project: SecondaryProject } {
  if (projectId === 'projectmate') {
    return { kind: 'featured', project: PROJECTMATE_DATA };
  }
  return { kind: 'secondary', project: SECONDARY_PROJECT_DATA };
}

/**
 * Counts the total number of distinct skills listed across categories.
 */
export function getTotalSkillCount(categories: SkillCategory[] = SKILL_CATEGORIES): number {
  return categories.reduce((sum, category) => sum + category.items.length, 0);
}

/**
 * Verifies that every sub-module group in ProjectMate only references authentic
 * ProjectMate features and that the union of specialized groups covers all 12 features.
 */
export function validateProjectMateModuleCoverage(): {
  allFeaturesValid: boolean;
  coveredCount: number;
  expectedCount: number;
} {
  const canonicalSet = new Set(PROJECTMATE_DATA.features);
  const specializedGroups = PROJECTMATE_MODULE_GROUPS.filter((g) => g.id !== 'all');

  let allFeaturesValid = true;
  const coveredSet = new Set<string>();

  for (const group of specializedGroups) {
    for (const feature of group.features) {
      if (!canonicalSet.has(feature)) {
        allFeaturesValid = false;
      }
      coveredSet.add(feature);
    }
  }

  return {
    allFeaturesValid,
    coveredCount: coveredSet.size,
    expectedCount: canonicalSet.size,
  };
}
