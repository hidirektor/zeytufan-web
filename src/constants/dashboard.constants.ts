import dashboardData from "@demo-data/dashboard.json";
import type {
  AdvisorRecord,
  AnnouncementItem,
  CourseItem,
  DonutSegment,
  InstitutionRecord,
  MeetingItem,
  StatMetric,
  StudentRecord,
  SystemActivityItem,
  SystemHealthItem,
  TaskItem,
} from "@/types";

export const STUDENT_STATS = dashboardData.studentStats as StatMetric[];
export const STUDENT_GPA_SERIES = dashboardData.studentGpaSeries;
export const STUDENT_REMAINING_COURSES =
  dashboardData.studentRemainingCourses as CourseItem[];

export const ADVISOR_STATS = dashboardData.advisorStats as StatMetric[];
export const INITIAL_STUDENTS =
  dashboardData.initialStudents as StudentRecord[];
export const INITIAL_MEETINGS = dashboardData.initialMeetings as MeetingItem[];
export const INITIAL_TASKS = dashboardData.initialTasks as TaskItem[];

export const INSTITUTION_STATS =
  dashboardData.institutionStats as StatMetric[];
export const INSTITUTION_DEPARTMENT_DONUT =
  dashboardData.institutionDepartmentDonut as DonutSegment[];
export const INSTITUTION_PERFORMANCE_BARS =
  dashboardData.institutionPerformanceBars;
export const INITIAL_ADVISORS =
  dashboardData.initialAdvisors as AdvisorRecord[];
export const ANNOUNCEMENTS_LIST =
  dashboardData.announcementsList as AnnouncementItem[];

export const SYSOP_STATS = dashboardData.sysopStats as StatMetric[];
export const SYSOP_INSTITUTION_DONUT =
  dashboardData.sysopInstitutionDonut as DonutSegment[];
export const SYSOP_GROWTH_MONTHS = dashboardData.sysopGrowthMonths;
export const SYSOP_RECENT_INSTITUTIONS =
  dashboardData.sysopRecentInstitutions as InstitutionRecord[];
export const SYSOP_RECENT_ACTIVITIES =
  dashboardData.sysopRecentActivities as SystemActivityItem[];
export const SYSOP_HEALTH_STATUS =
  dashboardData.sysopHealthStatus as SystemHealthItem[];
