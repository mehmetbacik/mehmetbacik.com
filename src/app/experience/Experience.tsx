"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import styles from "./styles/Experience.module.scss";
import { experienceData, technologyIconMapping } from "@/data/experienceData";

export interface ExperienceProps {
  id: string;
}

interface ExperienceEntry {
  item: typeof experienceData[number];
  index: number;
}

interface ExperienceGroup {
  company: string;
  logo: string;
  entries: ExperienceEntry[];
  sortDate: number;
}

const monthMap: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

const parseMonthYear = (value: string): number => {
  const [month, year] = value.trim().split(" ");
  const monthIndex = monthMap[month];

  if (monthIndex === undefined || !year) {
    return 0;
  }

  return Number(year) * 12 + monthIndex;
};

const getExperienceRange = (date: string) => {
  const [startDate, endDate] = date.split(" - ");

  const start = parseMonthYear(startDate);

  const now = new Date();
  const currentMonth = now.getFullYear() * 12 + now.getMonth();

  const end = endDate === "Present" ? currentMonth : parseMonthYear(endDate);

  return { start, end };
};

const calculateProfessionalExperience = (): number => {
  const ranges = experienceData
    .map((item) => getExperienceRange(item.date))
    .filter(({ start, end }) => start > 0 && end >= start)
    .sort((a, b) => a.start - b.start);

  if (!ranges.length) return 0;

  let totalMonths = 0;
  let currentStart = ranges[0].start;
  let currentEnd = ranges[0].end;

  ranges.slice(1).forEach(({ start, end }) => {
    if (start <= currentEnd + 1) {
      currentEnd = Math.max(currentEnd, end);
    } else {
      totalMonths += currentEnd - currentStart + 1;
      currentStart = start;
      currentEnd = end;
    }
  });

  totalMonths += currentEnd - currentStart + 1;

  return Math.floor(totalMonths / 12);
};

const Experience: React.FC<ExperienceProps> = ({ id }) => {
  const [selectedExperience, setSelectedExperience] = useState<number | null>(
    null,
  );

  const selectedItem =
    selectedExperience !== null ? experienceData[selectedExperience] : null;

  const professionalYears = useMemo(
    () => calculateProfessionalExperience(),
    [],
  );

  const organizationCount = useMemo(
    () => new Set(experienceData.map((item) => item.company)).size,
    [],
  );

  const experienceGroups = useMemo(() => {
    const groups = new Map<string, ExperienceGroup>();

    experienceData.forEach((item, index) => {
      const entry: ExperienceEntry = { item, index };
      const { start } = getExperienceRange(item.date);

      const existingGroup = groups.get(item.company);

      if (existingGroup) {
        existingGroup.entries.push(entry);
        existingGroup.sortDate = Math.max(existingGroup.sortDate, start);
      } else {
        groups.set(item.company, {
          company: item.company,
          logo: item.logo,
          entries: [entry],
          sortDate: start,
        });
      }
    });

    return Array.from(groups.values()).sort((a, b) => b.sortDate - a.sortDate);
  }, []);

  const togglePopup = (index: number) => {
    setSelectedExperience((current) => (current === index ? null : index));
  };

  useEffect(() => {
    if (selectedExperience === null) return;

    document.body.classList.add("no-scroll");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedExperience(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedExperience]);

  return (
    <section id={id} className={`container mx-auto px-4 ${styles.experience}`}>
      <div className={styles.experience_content}>
        <div className={styles.experience_headline}>
          <h1 className={styles.experience_bigtitle}>Experience</h1>
          <h2 className={styles.experience_title}>Experience</h2>
        </div>

        <div className={styles.experience_intro}>
          <p>
            A journey through frontend development, technical leadership,
            software project management, and digital commerce.
          </p>
        </div>

        <div className={styles.experience_stats}>
          <div className={styles.experience_stat}>
            <span className={styles.experience_stat_value}>
              {professionalYears}+
            </span>
            <span className={styles.experience_stat_label}>
              Years of Experience
            </span>
          </div>

          <div className={styles.experience_stat}>
            <span className={styles.experience_stat_value}>
              {experienceData.length}
            </span>
            <span className={styles.experience_stat_label}>
              Career Positions
            </span>
          </div>

          <div className={styles.experience_stat}>
            <span className={styles.experience_stat_value}>
              {organizationCount}
            </span>
            <span className={styles.experience_stat_label}>Organizations</span>
          </div>
        </div>

        <div className={styles.experience_timeline}>
          {experienceGroups.map((group) => (
            <div key={group.company} className={styles.timeline_item}>
              <div className={styles.timeline_marker}>
                <span />
              </div>

              <div className={styles.timeline_card}>
                <div className={styles.timeline_company}>
                  <div className={styles.timeline_logo}>
                    <Image
                      src={group.logo}
                      alt={`${group.company} Logo`}
                      width={64}
                      height={64}
                    />
                  </div>

                  <div className={styles.timeline_company_info}>
                    <h3>{group.company}</h3>

                    <span>
                      {group.entries.length > 1
                        ? `${group.entries.length} Positions`
                        : group.entries[0].item.date}
                    </span>
                  </div>

                  {group.entries.length > 1 && (
                    <span className={styles.timeline_position_count}>
                      {group.entries.length} Roles
                    </span>
                  )}
                </div>

                <div className={styles.timeline_positions}>
                  {group.entries.map(({ item, index }) => {
                    const allTechnologies = item.technology.split(" - ");
                    const technologies = allTechnologies.slice(0, 3);
                    const remainingTechnologies =
                      allTechnologies.length - technologies.length;

                    const description = item.description.replace(/\s+/g, " ");

                    return (
                      <button
                        key={`${item.title}-${index}`}
                        type="button"
                        className={styles.timeline_position}
                        onClick={() => togglePopup(index)}
                        aria-label={`${item.title} at ${item.company}, ${item.date}. View details`}
                      >
                        <div className={styles.timeline_position_main}>
                          <div className={styles.timeline_position_info}>
                            <h4>{item.title}</h4>
                            <span>{item.date}</span>
                          </div>

                          <Icon
                            icon="fa6-solid:arrow-up-right-from-square"
                            className={styles.timeline_detail_icon}
                            aria-hidden="true"
                          />
                        </div>

                        <p className={styles.timeline_description}>
                          {description.slice(0, 130)}
                          {description.length > 130 ? "..." : ""}
                        </p>

                        <div className={styles.timeline_technologies}>
                          {technologies.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}

                          {remainingTechnologies > 0 && (
                            <span className={styles.timeline_more}>
                              +{remainingTechnologies}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className={styles.experience_popup}
          onClick={() => setSelectedExperience(null)}
        >
          <div
            className={styles.experience_popup_content}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-popup-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.close_button}
              onClick={() => setSelectedExperience(null)}
              aria-label="Close experience details"
            >
              <Icon icon="fa6-solid:xmark" width="22" height="22" />
            </button>

            <div className={styles.popup_header}>
              <h3
                id="experience-popup-title"
                className={styles.experience_popup_title}
              >
                {selectedItem.title}
              </h3>

              <p className={styles.popup_company}>{selectedItem.company}</p>

              <span className={styles.popup_date}>{selectedItem.date}</span>
            </div>

            <div className={styles.popup_description}>
              {selectedItem.description}
            </div>

            <div className={styles.experience_popup_tech_used}>
              <h4 className={styles.tech_used_title}>Technologies & Skills</h4>

              <ul className={styles.tech_used_list}>
                {selectedItem.technology.split(" - ").map((tech) => (
                  <li key={tech} className={styles.tech_used_list_item}>
                    <Icon
                      icon={technologyIconMapping[tech] || "fa-solid:circle"}
                      width="18"
                      height="18"
                      aria-hidden="true"
                    />

                    <span className={styles.tech_used_item_title}>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
