/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import StudentFormModal from "../components/admin/StudentFormModal";
import StudentTable from "../components/admin/StudentTable";
import mockStudentsSeed from "../data/mockstudent";

const PAGE_SIZE = 10;

function normalize(value) {
  return (value || "").toString().trim().toLowerCase();
}

function applyLocalFilters(students, filters) {
  return students.filter((student) => {
    const fullName = normalize(student.full_name);
    const email = normalize(student.email);
    const mobile = normalize(student.mobile);
    const course = normalize(student.academic_info?.course);
    const studyYear = normalize(student.academic_info?.study_year);
    const cgpa = normalize(student.academic_info?.cgpa);
    const graduationPlan = normalize(student.future_plan?.plan_after_graduation);
    const careerGoal = normalize(student.future_plan?.career_goal);
    const abroadInterest = normalize(student.future_plan?.abroad_interest);
    const internshipCompleted = normalize(student.additional_info?.internship_completed);
    const internshipInterest = normalize(student.additional_info?.internship_interest);
    const certification = normalize(student.additional_info?.certification);

    if (filters.search) {
      const query = normalize(filters.search);
      const matchesSearch =
        fullName.includes(query) || email.includes(query) || mobile.includes(query);
      if (!matchesSearch) return false;
    }

    if (filters.full_name && !fullName.includes(normalize(filters.full_name))) return false;
    if (filters.mobile && !mobile.includes(normalize(filters.mobile))) return false;
    if (filters.cgpa && !cgpa.includes(normalize(filters.cgpa))) return false;
    if (filters.department && course !== normalize(filters.department)) return false;
    if (filters.year_of_study && studyYear !== normalize(filters.year_of_study)) return false;
    if (filters.plan_after_graduation && graduationPlan !== normalize(filters.plan_after_graduation)) return false;
    if (filters.career_goal && careerGoal !== normalize(filters.career_goal)) return false;
    if (filters.abroad_interest && abroadInterest !== normalize(filters.abroad_interest)) return false;
    if (filters.internship_completed && internshipCompleted !== normalize(filters.internship_completed)) return false;
    if (filters.internship_interest && internshipInterest !== normalize(filters.internship_interest)) return false;
    if (filters.certification && !certification.includes(normalize(filters.certification))) return false;

    return true;
  });
}

function AdminDashboard({
  pageTitle = "Dashboard",
  description = "Overview of all student records.",
}) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [timeInfo, setTimeInfo] = useState({ time: "", date: "", greeting: "" });

  const [useLocalData, setUseLocalData] = useState(false);
  const [localStudents, setLocalStudents] = useState(() => mockStudentsSeed);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const { filters, userName } = useOutletContext() || { filters: {} };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      const dateStr = now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric",
      });

      const hour = now.getHours();
      let greetingStr = "Good Evening";
      if (hour < 12) greetingStr = "Good Morning";
      else if (hour < 18) greetingStr = "Good Afternoon";

      setTimeInfo({ time: timeStr, date: dateStr, greeting: greetingStr });
    };

    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const filteredLocalStudents = useMemo(
    () => applyLocalFilters(localStudents, filters || {}),
    [localStudents, filters]
  );

  const fetchFromLocal = useCallback(() => {
    const total = filteredLocalStudents.length;
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const safePage = Math.min(page, pages);

    const start = (safePage - 1) * PAGE_SIZE;
    const paged = filteredLocalStudents.slice(start, start + PAGE_SIZE);

    if (safePage !== page) setPage(safePage);

    setStudents(paged);
    setTotalCount(total);
    setTotalPages(pages);
    setLoading(false);
  }, [filteredLocalStudents, page]);

  const fetchStudents = useCallback(async () => {
    setLoading(true);

    if (useLocalData) {
      fetchFromLocal();
      return;
    }

    try {
      const params = new URLSearchParams();
      params.append("page", page);

      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value);
        });
      }

      const response = await axios.get(
        `http://127.0.0.1:8000/api/students/admin/students/?${params.toString()}`
      );

      const results = response.data.results || response.data || [];

      setStudents(results);

      if (response.data.count !== undefined) {
        const pages = Math.ceil(response.data.count / PAGE_SIZE);
        setTotalCount(response.data.count);
        setTotalPages(pages);
      } else {
        const pages = Math.ceil(results.length / PAGE_SIZE);
        setTotalCount(results.length);
        setTotalPages(pages);
      }

      setUseLocalData(false);
    } catch (err) {
      console.error(err);
      setUseLocalData(true);
      fetchFromLocal();
      return;
    }

    setLoading(false);
  }, [page, filters, useLocalData, fetchFromLocal]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleDelete = async (studentId) => {
    if (!window.confirm("Are you sure you want to delete this student record?")) return;

    if (useLocalData) {
      setLocalStudents((prev) => prev.filter((s) => s.id !== studentId));
      return;
    }

    try {
      await axios.delete(`http://127.0.0.1:8000/api/students/admin/students/${studentId}/`);
      fetchStudents();
    } catch (err) {
      console.error(err);
      setUseLocalData(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  const isDashboard = pageTitle === "Dashboard";

  return (
    <div className="flex flex-col h-full">
      <header className="bg-white shadow rounded-lg mb-6 border border-gray-200">
        <div className="px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isDashboard
                ? `${timeInfo.greeting}, ${userName || "Admin"}!`
                : pageTitle}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {isDashboard
                ? "Here is the summary of your student records."
                : description}
            </p>
          </div>

          {isDashboard && (
            <div className="text-right hidden sm:block">
              <p className="text-lg font-semibold text-teal-600">
                {timeInfo.time}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{timeInfo.date}</p>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 w-full mx-auto">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="mt-8 bg-white shadow rounded-lg overflow-hidden border border-gray-200">
          <StudentTable
            students={students}
            loading={loading}
            onView={handleViewDetails}
            onDelete={handleDelete}
          />
        </div>
      </main>

      {isModalOpen && (
        <StudentFormModal
          student={selectedStudent}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default AdminDashboard;