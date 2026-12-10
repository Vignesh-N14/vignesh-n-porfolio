import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../utils/portfolioData';
import {
  filterSkillCategories,
  getSkillFilterTabs,
  type SkillFilterId,
} from '../utils/portfolioHelpers';
import { RevealItem, RevealSection } from './RevealSection';
import { TechIcon } from './TechIcon';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilterId>('all');

  const filterTabs = getSkillFilterTabs();
  const visibleCategories = filterSkillCategories(SKILL_CATEGORIES, selectedCategory);
  const isFilteredSingle = visibleCategories.length === 1;

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <RevealSection>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                Capabilities
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                Technical Skills
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-[1.7]">
                Technologies and tools I use to build responsive, functional, and maintainable web applications.
              </p>
            </div>
          </div>

          {/* Interactive Editorial Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter skills by category"
            data-testid="skills-filter-bar"
            className="mt-9 inline-flex w-fit max-w-full flex-nowrap items-center gap-1 xl:gap-1.5 overflow-x-auto overscroll-x-contain rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-strong)] p-1.5"
          >
            {filterTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={(e) => {
                    setSelectedCategory(tab.id);
                    e.currentTarget.scrollIntoView({
                      behavior: 'auto',
                      inline: 'nearest',
                      block: 'nearest',
                    });
                  }}
                  className={`rounded-xl px-3 py-2 lg:px-2 xl:px-3.5 text-sm lg:text-[12.5px] xl:text-sm font-semibold transition-all duration-200 active:scale-[0.97] whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-primary)] ${
                    isActive
                      ? 'bg-[#F36B3B] text-[#22211F] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Animated Typography-Based Skill Layout */}
          <div
            key={selectedCategory}
            data-testid="skills-grid"
            className="animate-skill-switch mt-10"
          >
            {isFilteredSingle ? (
              <div className="border-t border-b border-[var(--border-medium)] py-9">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between mb-7">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {visibleCategories[0].title}
                    </h3>
                    {visibleCategories[0].subtitle && (
                      <p className="mt-1.5 text-sm sm:text-base font-medium text-[var(--text-accent)]">
                        {visibleCategories[0].subtitle}
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-xs sm:text-sm text-[var(--text-secondary)]">
                    {visibleCategories[0].items.length}{' '}
                    {visibleCategories[0].items.length === 1 ? 'ITEM' : 'ITEMS'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visibleCategories[0].items.map((skill) => (
                    <div
                      key={skill.name}
                      className="skill-tag-editorial group/badge flex items-center gap-4 rounded-2xl border border-[var(--border-medium)] bg-[var(--bg-surface)] px-5 py-4 text-base sm:text-lg font-semibold text-[var(--text-primary)]"
                    >
                      <TechIcon
                        iconKey={skill.iconKey}
                        className="w-6 h-6 shrink-0 transition-transform duration-200 group-hover/badge:scale-110"
                      />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {visibleCategories.map((category, idx) => (
                  <RevealItem key={category.id} index={idx} staggerMs={75}>
                    <div className="py-7 sm:py-8 px-3 -mx-3 rounded-xl grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center transition-colors duration-200 hover:bg-[var(--bg-surface-soft)]">
                      <div className="lg:col-span-4">
                        <h3 className="font-display text-xl sm:text-[1.35rem] font-bold tracking-tight text-[var(--text-primary)]">
                          {category.title}
                        </h3>
                        {category.subtitle && (
                          <p className="mt-1 text-sm sm:text-[15px] font-medium text-[var(--text-accent)]">
                            {category.subtitle}
                          </p>
                        )}
                      </div>

                      <div className="lg:col-span-8 flex flex-wrap gap-3">
                        {category.items.map((skill) => (
                          <div
                            key={skill.name}
                            className="skill-tag-editorial group/badge inline-flex items-center gap-2.5 rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)] px-4 py-2.5 text-[15px] sm:text-base font-medium text-[var(--text-primary)]"
                          >
                            <TechIcon
                              iconKey={skill.iconKey}
                              className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-200 group-hover/badge:scale-110"
                            />
                            <span className="whitespace-nowrap">{skill.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </div>
            )}
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
