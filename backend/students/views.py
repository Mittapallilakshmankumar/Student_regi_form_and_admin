

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo
from .serializers import (
    StudentSerializer,
    AcademicSerializer,
    CourseInterestSerializer,
    FuturePlansSerializer,
    AdditionalInfoSerializer
)

# 1️⃣ Personal Info
class StudentPersonalView(APIView):
    def post(self, request):
        serializer = StudentSerializer(data=request.data)
        if serializer.is_valid():
            student = serializer.save()
            return Response({"studentId": student.id}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# 2️⃣ Academic Info
class AcademicView(APIView):
    def post(self, request):
        student_id = request.data.get('student')
        if not student_id:
            return Response({"message": "Student ID is required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid Student ID"}, status=400)

        if AcademicInfo.objects.filter(student=student).exists():
            return Response({"message": "Academic info already exists"}, status=400)

        data = request.data.copy()
        data.pop('student', None)
        serializer = AcademicSerializer(data=data)
        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)
        
        # <-- log errors here
        print("Academic serializer errors:", serializer.errors)
        return Response(serializer.errors, status=400)
# 3️⃣ Course Interest
class CourseInterestView(APIView):
    def post(self, request):
        student_id = request.data.get('student')
        if not student_id:
            return Response({"message": "Student ID is required"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid Student ID"}, status=status.HTTP_400_BAD_REQUEST)

        if CourseInterest.objects.filter(student=student).exists():
            return Response({"message": "Course interest already exists"}, status=status.HTTP_400_BAD_REQUEST)

        data = request.data.copy()
        data.pop('student', None)

        serializer = CourseInterestSerializer(data=data)
        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# 4️⃣ Future Plans
class FuturePlansView(APIView):
    def post(self, request):
        student_id = request.data.get('student')
        if not student_id:
            return Response({"message": "Student ID is required"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid Student ID"}, status=status.HTTP_400_BAD_REQUEST)

        if FuturePlans.objects.filter(student=student).exists():
            return Response({"message": "Future plans already exists"}, status=status.HTTP_400_BAD_REQUEST)

        data = request.data.copy()
        data.pop('student', None)

        serializer = FuturePlansSerializer(data=data)
        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# 5️⃣ Additional Info
class AdditionalInfoView(APIView):
    def post(self, request):
        student_id = request.data.get('student')
        if not student_id:
            return Response({"message": "Student ID is required"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid Student ID"}, status=status.HTTP_400_BAD_REQUEST)

        if AdditionalInfo.objects.filter(student=student).exists():
            return Response({"message": "Additional info already exists"}, status=status.HTTP_400_BAD_REQUEST)

        data = request.data.copy()
        data.pop('student', None)

        serializer = AdditionalInfoSerializer(data=data)
        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# 6️⃣ Admin - Get All Students Data
# class AdminStudentsView(APIView):
#     def get(self, request):

#         students = Student.objects.all()

#         data = []

#         for student in students:

#             academic = AcademicInfo.objects.filter(student=student).first()
#             course = CourseInterest.objects.filter(student=student).first()
#             future = FuturePlans.objects.filter(student=student).first()
#             additional = AdditionalInfo.objects.filter(student=student).first()

#             data.append({
#                 "id": student.id,
#                 "full_name": student.full_name,
#                 "email": student.email,
#                 "mobile": student.mobile_number,

#                 "academic_info": {
#                     "course": academic.department if academic else None,
#                     "study_year": academic.year_of_study if academic else None,
#                     "cgpa": academic.cgpa if academic else None,
#                 },

#                 "future_plan": {
#                     "plan_after_graduation": future.plan_after_graduation if future else None,
#                     "career_goal": future.career_goal_type if future else None,
#                     "abroad_interest": future.interested_in_abroad if future else None,
#                 },

#                 "additional_info": {
#                     "internship_completed": additional.internship_completed if additional else None,
#                     "internship_interest": additional.interested_in_internship if additional else None,
#                     "certification": additional.has_certifications if additional else None,
#                 }
#             })

#         return Response(data)

# from django.db.models import Q
# from rest_framework.views import APIView
# from rest_framework.response import Response

# class AdminStudentsView(APIView):

#     def get(self, request):

#         students = Student.objects.all()

#         mobile = request.GET.get("mobile")
#         career_goal = request.GET.get("career_goal")
#         abroad_interest = request.GET.get("abroad_interest")
#         internship_interest = request.GET.get("internship_interest")

#         data = []

#         for student in students:

#             academic = AcademicInfo.objects.filter(student=student).first()
#             future = FuturePlans.objects.filter(student=student).first()
#             additional = AdditionalInfo.objects.filter(student=student).first()

#             # mobile filter
#             if mobile and mobile not in student.mobile_number:
#                 continue

#             # career goal filter
#             if career_goal and future and future.career_goal_type != career_goal:
#                 continue

#             # abroad filter
#             if abroad_interest and future:
#                 abroad_bool = abroad_interest.lower() == "yes"
#                 if future.interested_in_abroad != abroad_bool:
#                     continue

#             # internship interest filter
#             if internship_interest and additional:
#                 internship_bool = internship_interest.lower() == "yes"
#                 if additional.interested_in_internship != internship_bool:
#                     continue

#             data.append({
#                 "id": student.id,
#                 "full_name": student.full_name,
#                 "email": student.email,
#                 "mobile": student.mobile_number,

#                 "academic_info": {
#                     "course": academic.department if academic else None,
#                     "study_year": academic.year_of_study if academic else None,
#                     "cgpa": academic.cgpa if academic else None,
#                 },

#                 "future_plan": {
#                     "plan_after_graduation": future.plan_after_graduation if future else None,
#                     "career_goal": future.career_goal_type if future else None,
#                     "abroad_interest": future.interested_in_abroad if future else None,
#                 },

#                 "additional_info": {
#                     "internship_completed": additional.internship_completed if additional else None,
#                     "internship_interest": additional.interested_in_internship if additional else None,
#                     "certification": additional.has_certifications if additional else None,
#                 }
#             })

#         return Response(data)

from django.db.models import Q
from rest_framework.views import APIView
from rest_framework.response import Response

class AdminStudentsView(APIView):

    def get(self, request):

        students = Student.objects.all()

        # 🔹 Query params from React
        search = request.GET.get("search")
        full_name = request.GET.get("full_name")
        mobile = request.GET.get("mobile")
        department = request.GET.get("department")
        year_of_study = request.GET.get("year_of_study")
        career_goal = request.GET.get("career_goal")
        plan_after_graduation = request.GET.get("plan_after_graduation")

        data = []

        for student in students:

            academic = AcademicInfo.objects.filter(student=student).first()
            future = FuturePlans.objects.filter(student=student).first()
            additional = AdditionalInfo.objects.filter(student=student).first()

            # 🔹 Search filter
            if search:
                if not (
                    search.lower() in student.full_name.lower()
                    or search.lower() in student.email.lower()
                    or search.lower() in student.mobile_number
                ):
                    continue

            # 🔹 Name filter
            if full_name and full_name.lower() not in student.full_name.lower():
                continue

            # 🔹 Mobile filter
            if mobile and mobile not in student.mobile_number:
                continue

            # 🔹 Department filter
            if department and academic and academic.department != department:
                continue

            # 🔹 Year filter
            if year_of_study and academic and academic.year_of_study != year_of_study:
                continue

            # 🔹 Future plan filter
            if plan_after_graduation and future and future.plan_after_graduation != plan_after_graduation:
                continue

            # 🔹 Career goal filter
            if career_goal and future and future.career_goal_type != career_goal:
                continue

            data.append({
                "id": student.id,
                "full_name": student.full_name,
                "email": student.email,
                "mobile": student.mobile_number,

                "academic_info": {
                    "course": academic.department if academic else None,
                    "study_year": academic.year_of_study if academic else None,
                    "cgpa": academic.cgpa if academic else None,
                },

                "future_plan": {
                    "plan_after_graduation": future.plan_after_graduation if future else None,
                    "career_goal": future.career_goal_type if future else None,
                    "abroad_interest": future.interested_in_abroad if future else None,
                },

                "additional_info": {
                    "internship_completed": additional.internship_completed if additional else None,
                    "internship_interest": additional.interested_in_internship if additional else None,
                    "certification": additional.has_certifications if additional else None,
                }
            })

        return Response(data)